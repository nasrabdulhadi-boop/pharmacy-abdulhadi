export function formatClinicalDoseRange(result) {
  if (!result?.ok) return '';
  const format = value => Number.isInteger(value) ? String(value) : Number(value.toFixed(2)).toString();
  if (!Number.isFinite(result.doseMinMg) || !Number.isFinite(result.doseMaxMg)) return '';
  return result.doseMinMg === result.doseMaxMg
    ? format(result.doseMinMg) + ' mg'
    : format(result.doseMinMg) + '–' + format(result.doseMaxMg) + ' mg';
}
