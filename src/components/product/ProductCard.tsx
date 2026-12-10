import { Link } from "react-router-dom"
import { CheckIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { ProductImage } from "@/components/product/ProductImage"
import { useAddedFeedback } from "@/hooks/useAddedFeedback"
import { formatPHP } from "@/lib/formatters"
import { getProductBrand, getProductDisplayName } from "@/lib/productDisplay"
import { useCartStore } from "@/store/cartStore"
import type { Product } from "@/types"

export interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const addToCart = useCartStore((state) => state.addToCart)
  const { justAdded, showAddedFeedback } = useAddedFeedback()

  return (
    <Card className="h-full gap-0 rounded-none bg-transparent py-0 ring-0">
      <Link to={`/product/${product.id}`} className="group block overflow-hidden focus-visible:ring-3 focus-visible:ring-ring/50" aria-label={`View ${product.name}`}>
        <div className="aspect-square bg-white p-3 sm:p-4">
          <ProductImage src={product.image} alt={product.name} category={product.category}
            className="transition-transform duration-300 motion-safe:group-hover:scale-[1.035]" />
        </div>
      </Link>
      <CardHeader className="gap-1 px-0 pt-3 pb-3">
        <p className="text-[11px] font-medium tracking-wide text-muted-foreground uppercase">{getProductBrand(product)}</p>
        <CardTitle className="min-h-10 text-sm leading-5 sm:text-base sm:leading-5">
          <Link to={`/product/${product.id}`} className="hover:underline focus-visible:ring-3 focus-visible:ring-ring/50">
            {getProductDisplayName(product)}
          </Link>
        </CardTitle>
        <p className="text-sm font-medium tabular-nums">{formatPHP(product.price)}</p>
      </CardHeader>
      <CardFooter className="mt-auto gap-0 rounded-none border-0 bg-transparent p-0">
        <Button type="button" className="h-11 w-full rounded-none" variant={justAdded ? "default" : "outline"}
          aria-label={`Add ${product.name} to bag`}
          onClick={() => { addToCart(product, 1); showAddedFeedback() }}>
          {justAdded ? <><CheckIcon /> Added</> : "Add to bag"}
        </Button>
        <span role="status" className="sr-only">{justAdded ? `${product.name} added to bag` : ""}</span>
      </CardFooter>
    </Card>
  )
}
