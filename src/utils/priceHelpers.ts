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
  if (typeof rawPrice === "number") return isNaN(rawPrice) || !isFinite(rawPrice) ? 0 : rawPrice;

  const cleaned = String(rawPrice).replace(/[£$€,\s]/g, "").trim();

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
export function getPriceEligibilityStatus(rawPrice: string | number | null | undefined): PriceEligibility {
  const numericPrice = parsePriceValue(rawPrice);
  const eligible = numericPrice > 0;

  return {
    isEligible: eligible,
    numericPrice,
    label: eligible ? "Eligible" : "Not Eligible",
    badgeVariant: eligible ? "eligible" : "ineligible",
    reason: eligible ? "Participates in Compare Prices" : numericPrice === 0 ? "Price is £0.00 (excluded from Compare Prices)" : "Missing price (excluded from Compare Prices)",
  };
}

/**
 * Formats a raw price for display in supplier tables and comparison views.
 */
export function formatPriceDisplay(rawPrice: string | number | null | undefined, currencySymbol = "£"): string {
  if (rawPrice === null || rawPrice === undefined || rawPrice === "") return "—";

  const numeric = parsePriceValue(rawPrice);
  if (numeric === 0) return `${currencySymbol}0.00`;

  return `${currencySymbol}${numeric.toFixed(2)}`;
}

/**
 * Centralized filter helper for Compare Prices calculations and aggregations.
 * Filters out all items with invalid or zero price.
 */
export function filterEligibleProducts<T>(items: T[], getPrice: (item: T) => string | number | null | undefined): T[] {
  return items.filter((item) => isPriceEligible(getPrice(item)));
}

/**
 * Daily Full Price List batch upsert logic helper.
 * Simulates / implements matching existing supplier products by a unique key (SKU / uniqueId)
 * to update existing records without creating duplicates, inserting new items,
 * and preserving existing items not present in the current upload batch.
 */
export function batchUpsertPriceList<T extends Record<string, any>>(existingList: T[], incomingList: T[], keyField: keyof T): { result: T[]; updatedCount: number; insertedCount: number } {
  let updatedCount = 0;
  let insertedCount = 0;

  const existingMap = new Map<any, T>();
  existingList.forEach((item) => existingMap.set(item[keyField], item));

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

/**
 * Normalizes product names into clean searchable tokens, stripping packaging,
 * weight units, and common plurals for fair multi-supplier comparisons.
 */
export function normalizeProductStem(rawName: string): string[] {
  if (!rawName) return [];

  // Remove common pack/unit descriptors
  const cleaned = rawName
    .toLowerCase()
    .replace(/\b(\d+(?:\.\d+)?)\s*(kg|g|gm|gram|grams|kilo|kilos|kilogram|kilograms|lb|lbs|oz|ltr|litre|litres|ml)\b/gi, "")
    .replace(/\b(box|crate|punnet|bunch|bag|tray|net|sack|case|pack|carton|each|piece|per)\b/gi, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .trim();

  const stopWords = new Set(["fresh", "organic", "local", "premium", "select", "class", "1", "2", "grade", "a", "uk"]);

  return cleaned
    .split(/\s+/)
    .filter((w) => w.length > 1 && !stopWords.has(w))
    .map((w) => {
      // Basic singularization
      if (w.endsWith("oes")) return w.slice(0, -2); // tomatoes -> tomato, potatoes -> potato
      if (w.endsWith("ies")) return w.slice(0, -3) + "y"; // berries -> berry
      if (w.endsWith("s") && !w.endsWith("ss")) return w.slice(0, -1); // carrots -> carrot, onions -> onion
      return w;
    });
}

/**
 * Extracts pack weight (in kg) to normalize pricing across pack sizes.
 * e.g., "5kg box" -> 5, "500g pack" -> 0.5, "10kg" -> 10, "1 Box" -> null (no explicit weight)
 */
export function extractPackWeightKg(str: string): number | null {
  if (!str) return null;
  const s = String(str).toLowerCase();

  // Match kg / kilos / kilograms with word boundary
  const kgMatch = s.match(/(\d+(?:\.\d+)?)\s*(?:kg|kilo|kilogram|kilos|kilograms)\b/);
  if (kgMatch) return parseFloat(kgMatch[1]);

  // Match grams with word boundary (avoids false matches on garlic, ginger, etc.)
  const gMatch = s.match(/(\d+(?:\.\d+)?)\s*(?:g|gm|gram|grams)\b/);
  if (gMatch) return parseFloat(gMatch[1]) / 1000;

  // Match lbs / pounds with word boundary (1 lb ~ 0.453592kg)
  const lbMatch = s.match(/(\d+(?:\.\d+)?)\s*(?:lb|lbs|pound|pounds)\b/);
  if (lbMatch) return parseFloat(lbMatch[1]) * 0.453592;

  // Match oz / ounces (1 oz ~ 0.0283495kg)
  const ozMatch = s.match(/(\d+(?:\.\d+)?)\s*(?:oz|ounce|ounces)\b/);
  if (ozMatch) return parseFloat(ozMatch[1]) * 0.0283495;

  return null;
}

export interface PackPurchase {
  packCount: number;
  quantityDisplay: string;
}

export function calculatePackPurchase(
  requestedQuantity: number,
  requestedPack: string,
  offeredPack: string,
): PackPurchase | null {
  if (!Number.isInteger(requestedQuantity) || requestedQuantity <= 0) return null;

  const requestedWeight = extractPackWeightKg(requestedPack);
  const offeredWeight = extractPackWeightKg(offeredPack);
  if (requestedWeight !== null && offeredWeight !== null && offeredWeight > 0) {
    const packCount = Math.ceil((requestedQuantity * requestedWeight) / offeredWeight);
    const totalWeight = packCount * offeredWeight;
    const excessWeight = totalWeight - requestedQuantity * requestedWeight;
    return {
      packCount,
      quantityDisplay: `${packCount} × ${offeredPack} (${totalWeight.toFixed(2)}kg total${
        excessWeight > 0.0001 ? `, ${excessWeight.toFixed(2)}kg excess` : ''
      })`,
    };
  }

  if (requestedWeight !== null || offeredWeight !== null) return null;
  if (requestedPack.trim().toLowerCase() !== offeredPack.trim().toLowerCase()) return null;

  return {
    packCount: requestedQuantity,
    quantityDisplay: `${requestedQuantity} × ${offeredPack}`,
  };
}

/**
 * Calculates a match score between two product descriptions from 0 to 1.
 * Matches stems, variety qualifiers, and penalizes mismatched varieties (e.g. cherry vs beef).
 */
export function calculateProductMatchScore(name1: string, name2: string): number {
  if (!name1 || !name2) return 0;
  if (name1.trim().toLowerCase() === name2.trim().toLowerCase()) return 1.0;

  const tokens1 = normalizeProductStem(name1);
  const tokens2 = normalizeProductStem(name2);

  if (tokens1.length === 0 || tokens2.length === 0) return 0;

  const set2 = new Set(tokens2);
  const intersection = tokens1.filter((t) => set2.has(t));

  if (intersection.length === 0) return 0;

  // Key variety mismatches (e.g., cherry vs plum, red vs white, baby vs large)
  const varietyKeywords = ["cherry", "plum", "beef", "vine", "baby", "dutch", "red", "white", "brown", "sweet", "salad"];
  const var1 = tokens1.filter((t) => varietyKeywords.includes(t));
  const var2 = tokens2.filter((t) => varietyKeywords.includes(t));

  if (var1.length > 0 && var2.length > 0) {
    const commonVar = var1.filter((v) => var2.includes(v));
    if (commonVar.length === 0) {
      // Different specific varieties should NOT be matched
      return 0.2;
    }
  }

  // Jaccard similarity index
  const union = new Set([...tokens1, ...tokens2]);
  return intersection.length / union.size;
}

export interface MatchableProduct {
  name?: string;
  price?: string | number;
  unit?: string | null;
  pack?: string | null;
}

/**
 * Finds the best product match in a supplier's catalog for a given search product.
 */
export function findBestProductMatch<T extends MatchableProduct = MatchableProduct>(
  targetName: string,
  catalog: T[],
  threshold = 0.4
): { match: T | null; score: number } {
  let bestMatch: T | null = null;
  let bestScore = 0;

  for (const item of catalog) {
    const itemName = item.name || "";
    const score = calculateProductMatchScore(targetName, itemName);
    if (score > bestScore && score >= threshold) {
      bestScore = score;
      bestMatch = item;
    }
  }

  return { match: bestMatch, score: bestScore };
}