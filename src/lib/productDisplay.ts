import type { Product } from "@/types"

export function getProductBrand(product: Product): string {
  return product.specifications.Brand || product.category
}

export function getProductDisplayName(product: Product): string {
  const brand = product.specifications.Brand
  if (brand && product.name.toLowerCase().startsWith(`${brand.toLowerCase()} `)) {
    return product.name.slice(brand.length + 1)
  }
  return product.name
}
