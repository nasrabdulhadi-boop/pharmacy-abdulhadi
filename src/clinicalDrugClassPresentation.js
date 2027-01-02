export function clinicalClassListItems(value) {
 if (Array.isArray(value)) return value.filter(item => item !== null && item !== undefined && String(item).trim() !== '');
 if (value === null || value === undefined || String(value).trim() === '') return [];
 return [value];
}
