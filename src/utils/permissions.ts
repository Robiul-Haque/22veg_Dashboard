export type NormalizedPermissions = Record<string, boolean>;

/**
 * Normalizes team member permissions from the API into a boolean map.
 * The API can return an object, an array of keys, or a JSON string for older rows.
 */
export function normalizePermissions(raw: unknown): NormalizedPermissions {
  if (raw === null || raw === undefined || raw === '') return {};

  let value: unknown = raw;

  if (typeof value === 'string') {
    const trimmed = value.trim();
    if (!trimmed) return {};
    try {
      value = JSON.parse(trimmed);
    } catch {
      return {};
    }
    // Support legacy double-encoded JSON strings.
    if (typeof value === 'string') {
      try {
        value = JSON.parse(value);
      } catch {
        return {};
      }
    }
  }

  if (Array.isArray(value)) {
    const result: NormalizedPermissions = {};
    for (const item of value) {
      if (typeof item === 'string' && item) {
        result[item] = true;
      } else if (item && typeof item === 'object') {
        const record = item as Record<string, unknown>;
        const key =
          (typeof record.key === 'string' && record.key) ||
          (typeof record.name === 'string' && record.name) ||
          (typeof record.permission === 'string' && record.permission) ||
          '';
        if (key) {
          result[key] = record.enabled !== false && record.value !== false;
        }
      }
    }
    return result;
  }

  if (typeof value === 'object' && value !== null) {
    const result: NormalizedPermissions = {};
    for (const [key, entry] of Object.entries(value as Record<string, unknown>)) {
      if (typeof entry === 'boolean') {
        result[key] = entry;
      } else if (typeof entry === 'string') {
        result[key] = entry === 'true';
      }
    }
    return result;
  }

  return {};
}
