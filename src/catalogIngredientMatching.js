const INGREDIENT_SEPARATORS = /[+/&;,|،؛\n\r]+/u;

export function normalizeIngredientToken(value) {
  return String(value ?? '')
    .normalize('NFKC')
    .toLocaleLowerCase()
    .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function splitActiveIngredients(value) {
  const seen = new Set();
  return String(value ?? '')
    .replace(/\\s+[-–—]\\s+/gu, ' + ')
    .split(INGREDIENT_SEPARATORS)
    .map(part => part.trim().replace(/^[\s.:]+|[\s.:]+$/g, ''))
    .filter(Boolean)
    .filter(part => {
      const key = normalizeIngredientToken(part);
      if (!key || seen.has(key)) return false;
      seen.add(key);
      return true;
    });
}

export function canonicalActiveIngredients(value) {
  return splitActiveIngredients(value)
    .map(normalizeIngredientToken)
    .sort()
    .join('||');
}

export function activeIngredientsMatch(left, right) {
  const a = canonicalActiveIngredients(left);
  const b = canonicalActiveIngredients(right);
  return Boolean(a && b && a === b);
}

export function buildActiveIngredientSuggestions(rows, term) {
  const query = normalizeIngredientToken(term);
  if (query.length < 2) return [];
  const values = new Map();
  for (const row of rows || []) {
    const composition = String(row?.active_ingredient ?? '').trim();
    const candidates = [composition, ...splitActiveIngredients(composition)];
    for (const candidate of candidates) {
      const value = String(candidate || '').trim();
      const key = normalizeIngredientToken(value);
      if (!key || !key.includes(query)) continue;
      if (!values.has(key)) values.set(key, value);
    }
  }
  return [...values.values()].sort((a, b) => {
    const ap = normalizeIngredientToken(a).startsWith(query) ? 0 : 1;
    const bp = normalizeIngredientToken(b).startsWith(query) ? 0 : 1;
    return ap - bp || a.localeCompare(b, undefined, {sensitivity:'base'});
  });
}

export function buildCatalogFieldSuggestions(rows, field, term) {
  const query = normalizeIngredientToken(term);
  if (query.length < 2 || !['dosage_form', 'manufacturer'].includes(field)) return [];
  const values = new Map();
  for (const row of rows || []) {
    const value = String(row?.[field] ?? '').trim();
    const key = normalizeIngredientToken(value);
    if (key && key.includes(query) && !values.has(key)) values.set(key, value);
  }
  return [...values.values()].sort((a, b) => {
    const ap = normalizeIngredientToken(a).startsWith(query) ? 0 : 1;
    const bp = normalizeIngredientToken(b).startsWith(query) ? 0 : 1;
    return ap - bp || a.localeCompare(b, undefined, {sensitivity:'base'});
  });
}
