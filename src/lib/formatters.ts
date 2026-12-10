const phpCurrencyFormatter = new Intl.NumberFormat("en-PH", {
  style: "currency",
  currency: "PHP",
})

export function formatPHP(amount: number): string {
  return phpCurrencyFormatter.format(amount)
}
