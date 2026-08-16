/**
 * priceHelpers.ts
 *
 * Centralized domain utilities for price parsing, formatting, compare eligibility,
 * and daily full price list batch upsert processing.
 */

export interface PriceEligibility {
  isEligible: boolean;
  numericPrice: number;
  label: "Eligible" | "Not Eligible";
  badgeVariant: "eligible" | "ineligible";
  reason?: string;
}

/**
 * Safely parses any price representation (string with currency, numeric, null, undefined)
 * into a valid floating number. Returns 0 if invalid, missing, or empty.
 */
export function parsePriceValue(rawPrice: string | number | null | undefined): number {
  if (rawPrice === null || rawPrice === undefined) return 0;
  if (typeof rawPrice === "number") {
    return isNaN(rawPrice) || !isFinite(rawPrice) ? 0 : rawPrice;
  }

  const cleaned = String(rawPrice)
    .replace(/[£$€,\s]/g, "")
    .trim();

  if (!cleaned) return 0;

  const parsed = parseFloat(cleaned);
  return isNaN(parsed) || !isFinite(parsed) ? 0 : parsed;
}

/**
 * Checks if a product's price is eligible for the "Compare Prices" process.
 * Authoritative rule: A product is eligible ONLY when price > 0.00.
 * 0.00, null, undefined, empty value, and missing prices are excluded.
 */
export function isPriceEligible(rawPrice: string | number | null | undefined): boolean {
  const numericPrice = parsePriceValue(rawPrice);
  return numericPrice > 0;
}

/**
 * Evaluates detailed eligibility metadata for UI badges, tooltips, and derived state.
 */
export function getPriceEligibilityStatus(
  rawPrice: string | number | null | undefined
): PriceEligibility {
  const numericPrice = parsePriceValue(rawPrice);
  const eligible = numericPrice > 0;

  return {
    isEligible: eligible,
    numericPrice,
    label: eligible ? "Eligible" : "Not Eligible",
    badgeVariant: eligible ? "eligible" : "ineligible",
    reason: eligible
      ? "Participates in Compare Prices"
      : numericPrice === 0
      ? "Price is £0.00 (excluded from Compare Prices)"
      : "Missing price (excluded from Compare Prices)",
  };
}

/**
 * Formats a raw price for display in supplier tables and comparison views.
 */
export function formatPriceDisplay(
  rawPrice: string | number | null | undefined,
  currencySymbol = "£"
): string {
  if (rawPrice === null || rawPrice === undefined || rawPrice === "") {
    return "—";
  }

  const numeric = parsePriceValue(rawPrice);
  if (numeric === 0) {
    return `${currencySymbol}0.00`;
  }

  return `${currencySymbol}${numeric.toFixed(2)}`;
}

/**
 * Centralized filter helper for Compare Prices calculations and aggregations.
 * Filters out all items with invalid or zero price.
 */
export function filterEligibleProducts<T>(
  items: T[],
  getPrice: (item: T) => string | number | null | undefined
): T[] {
  return items.filter((item) => isPriceEligible(getPrice(item)));
}

/**
 * Daily Full Price List batch upsert logic helper.
 * Simulates / implements matching existing supplier products by a unique key (SKU / uniqueId)
 * to update existing records without creating duplicates, inserting new items,
 * and preserving existing items not present in the current upload batch.
 */
export function batchUpsertPriceList<T extends Record<string, any>>(
  existingList: T[],
  incomingList: T[],
  keyField: keyof T
): { result: T[]; updatedCount: number; insertedCount: number } {
  let updatedCount = 0;
  let insertedCount = 0;

  const existingMap = new Map<any, T>();
  existingList.forEach((item) => {
    existingMap.set(item[keyField], item);
  });

  const updatedMap = new Map<any, T>(existingMap);

  incomingList.forEach((incomingItem) => {
    const key = incomingItem[keyField];
    if (existingMap.has(key)) {
      // Update existing record
      const prev = existingMap.get(key)!;
      updatedMap.set(key, {
        ...prev,
        ...incomingItem,
        updated:
          incomingItem.updated ||
          new Date().toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          }),
      });
      updatedCount++;
    } else {
      // Insert new record
      updatedMap.set(key, {
        ...incomingItem,
        updated:
          incomingItem.updated ||
          new Date().toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          }),
      });
      insertedCount++;
    }
  });

  return {
    result: Array.from(updatedMap.values()),
    updatedCount,
    insertedCount,
  };
}
