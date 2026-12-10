export const PRODUCT_CATEGORIES = [
  "Paddles",
  "Bags",
  "Balls",
  "Accessories",
] as const

export type ProductCategory = (typeof PRODUCT_CATEGORIES)[number]

export interface Product {
  id: string
  name: string
  description: string
  price: number
  category: ProductCategory
  image: string
  specifications: Record<string, string>
}

export interface CartItem {
  product: Product
  quantity: number
}

export interface CartStore {
  items: CartItem[]
  addToCart: (product: Product, quantity?: number) => void
  removeFromCart: (productId: string) => void
  updateQuantity: (productId: string, quantity: number) => void
  clearCart: () => void
}
