import { Link } from "react-router-dom"
import { ArrowLeftIcon, ShoppingBagIcon } from "lucide-react"
import { CartItem } from "@/components/cart/CartItem"
import { OrderSummary } from "@/components/cart/OrderSummary"
import { Button, buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { selectCartItems, selectCartSubtotal, selectCartTotalQuantity, useCartStore } from "@/store/cartStore"

export function Cart() {
  const items = useCartStore(selectCartItems)
  const itemCount = useCartStore(selectCartTotalQuantity)
  const subtotal = useCartStore(selectCartSubtotal)
  const clearCart = useCartStore((state) => state.clearCart)

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary">
        <ArrowLeftIcon className="size-4" /> Continue shopping
      </Link>
      <div className="mt-6 flex flex-wrap items-end justify-between gap-4 border-b border-border pb-5">
        <div>
          <h1 className="font-heading text-4xl font-medium tracking-[-0.05em] text-primary sm:text-5xl">Shopping bag</h1>
          <p className="mt-2 text-sm text-muted-foreground">{itemCount} {itemCount === 1 ? "item" : "items"}</p>
        </div>
        {items.length > 0 && <Button type="button" variant="ghost" className="rounded-none text-muted-foreground underline underline-offset-4" onClick={clearCart}>Clear bag</Button>}
      </div>

      {items.length === 0 ? (
        <div className="flex flex-col items-center py-16 text-center sm:py-24">
          <ShoppingBagIcon strokeWidth={1} className="mb-5 size-12 text-muted-foreground" aria-hidden="true" />
          <h2 className="font-heading text-2xl font-medium">Your bag is empty</h2>
          <p className="mt-2 max-w-sm text-sm leading-6 text-muted-foreground">Explore our collection of pickleball equipment.</p>
          <Link to="/" className={cn(buttonVariants(), "mt-6 h-11 rounded-none px-6")}>Shop the collection</Link>
        </div>
      ) : (
        <div className="mt-6 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <section aria-label="Bag items" className="min-w-0">
            <div className="hidden grid-cols-[1fr_auto] border-b border-border pb-3 text-xs font-medium text-muted-foreground sm:grid">
              <span>Product</span><span>Total</span>
            </div>
            {items.map((item) => <CartItem key={item.product.id} item={item} />)}
          </section>
          <OrderSummary itemCount={itemCount} subtotal={subtotal} />
        </div>
      )}
    </div>
  )
}
