// Форматування числа у гривнях (1234567 → 1 234 567)
export function formatUAH(amount) {
  return new Intl.NumberFormat('uk-UA').format(Math.round(amount));
}

// Відмінювання слова "донатер" залежно від числа
export function pluralDonors(n) {
  const last2 = n % 100;
  const last1 = n % 10;
  if (last2 >= 11 && last2 <= 19) return `${n} донатерів`;
  if (last1 === 1) return `${n} донатер`;
  if (last1 >= 2 && last1 <= 4) return `${n} донатери`;
  return `${n} донатерів`;
}
