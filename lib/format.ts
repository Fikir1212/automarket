export function formatPrice(cents: number) {
  return `${Math.round(cents / 100).toLocaleString("en-US")} birr`;
}