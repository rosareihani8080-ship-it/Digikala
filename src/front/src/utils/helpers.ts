// Helper to convert English digits to Persian digits
export function toPersianDigits(n: number | string): string {
  if (n === null || n === undefined) return '';
  const str = n.toString();
  const persianDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  return str.replace(/\d/g, (d) => persianDigits[parseInt(d, 10)]);
}

// Format numbers with thousands separators and Persian digits
export function formatPersianNumber(n: number): string {
  const parts = n.toLocaleString('en-US');
  return toPersianDigits(parts);
}

// Format currency in Tomans
export function formatToman(amount: number): string {
  return `${formatPersianNumber(amount)} تومان`;
}
