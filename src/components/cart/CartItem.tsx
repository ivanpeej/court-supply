import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { ProductImage } from "@/components/product/ProductImage"
import { QuantitySelector } from "@/components/product/QuantitySelector"
import { formatPHP } from "@/lib/formatters"
import { getProductBrand, getProductDisplayName } from "@/lib/productDisplay"
import { useCartStore } from "@/store/cartStore"
import type { CartItem as CartLine } from "@/types"

export interface CartItemProps {
  item: CartLine
}

export function CartItem({ item }: CartItemProps) {
  const updateQuantity = useCartStore((state) => state.updateQuantity)
  const removeFromCart = useCartStore((state) => state.removeFromCart)
  const lineTotal = item.product.price * item.quantity
  const quantityLabelId = `${item.product.id}-quantity-label`
  const product = item.product

  return (
    <article className="grid grid-cols-[5rem_minmax(0,1fr)] items-start gap-3 border-b border-border py-5 sm:grid-cols-[7rem_minmax(0,1fr)_auto] sm:gap-5">
      <Link to={`/product/${product.id}`} className="block aspect-square bg-white p-2 focus-visible:ring-3 focus-visible:ring-ring/50" aria-label={`View ${product.name}`}>
        <ProductImage src={product.image} alt={product.name} category={product.category} />
      </Link>
      <div className="min-w-0">
        <p className="text-[11px] font-medium tracking-wide text-muted-foreground uppercase">{getProductBrand(product)}</p>
        <h2 className="mt-1 text-sm font-medium leading-5 sm:text-base">
          <Link to={`/product/${product.id}`} className="hover:underline">{getProductDisplayName(product)}</Link>
        </h2>
        <p className="mt-1 text-xs text-muted-foreground">{formatPHP(product.price)} each</p>
        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2">
          <p id={quantityLabelId} className="sr-only">Quantity for {product.name}</p>
          <QuantitySelector value={item.quantity} labelledBy={quantityLabelId}
            onChange={(quantity) => updateQuantity(product.id, quantity)} />
          <Button type="button" variant="ghost" className="h-9 rounded-none px-1 text-xs text-muted-foreground underline underline-offset-4"
            aria-label={`Remove ${product.name}`} onClick={() => removeFromCart(product.id)}>Remove</Button>
        </div>
      </div>
      <p className="col-start-2 text-sm font-medium tabular-nums sm:col-start-auto sm:text-right">
        <span className="mr-2 text-xs font-normal text-muted-foreground sm:sr-only">Total</span>{formatPHP(lineTotal)}
      </p>
    </article>
  )
}
