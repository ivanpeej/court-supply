import { create } from "zustand"
import { persist } from "zustand/middleware"
import type { CartStore, Product } from "@/types"

function isPositiveSafeInteger(value: number): boolean {
  return Number.isSafeInteger(value) && value > 0
}

export const useCartStore = create<CartStore>()(
  persist(
    (set) => ({
      items: [],

      addToCart: (product: Product, quantity = 1) => {
        if (!isPositiveSafeInteger(quantity)) {
          return
        }

        set((state) => {
          const existingItem = state.items.find(
            (item) => item.product.id === product.id,
          )

          if (!existingItem) {
            return {
              items: [...state.items, { product, quantity }],
            }
          }

          const nextQuantity = existingItem.quantity + quantity
          if (!isPositiveSafeInteger(nextQuantity)) {
            return state
          }

          return {
            items: state.items.map((item) =>
              item.product.id === product.id
                ? { ...item, quantity: nextQuantity }
                : item,
            ),
          }
        })
      },

      removeFromCart: (productId: string) => {
        set((state) => ({
          items: state.items.filter((item) => item.product.id !== productId),
        }))
      },

      updateQuantity: (productId: string, quantity: number) => {
        if (!isPositiveSafeInteger(quantity)) {
          return
        }

        set((state) => {
          const itemExists = state.items.some(
            (item) => item.product.id === productId,
          )

          if (!itemExists) {
            return state
          }

          return {
            items: state.items.map((item) =>
              item.product.id === productId ? { ...item, quantity } : item,
            ),
          }
        })
      },

      clearCart: () => {
        set({ items: [] })
      },
    }),
    {
      name: "court-supply-cart",
      partialize: (state) => ({ items: state.items }),
    },
  ),
)

export function selectCartItems(state: CartStore) {
  return state.items
}

export function selectCartTotalQuantity(state: CartStore): number {
  return state.items.reduce((total, item) => total + item.quantity, 0)
}

export function selectCartSubtotal(state: CartStore): number {
  return state.items.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0,
  )
}
