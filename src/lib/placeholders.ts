import type { ProductCategory } from "@/types"

const CATEGORY_PLACEHOLDERS: Record<ProductCategory, string> = {
  Paddles: "/images/placeholders/paddles.svg",
  Bags: "/images/placeholders/bags.svg",
  Balls: "/images/placeholders/balls.svg",
  Accessories: "/images/placeholders/accessories.svg",
}

export function getCategoryPlaceholder(category: ProductCategory): string {
  return CATEGORY_PLACEHOLDERS[category]
}
