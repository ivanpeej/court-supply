import { useState } from "react"
import { Link, useParams } from "react-router-dom"
import { CheckIcon, ChevronRightIcon } from "lucide-react"
import { QuantitySelector } from "@/components/product/QuantitySelector"
import { ProductImage } from "@/components/product/ProductImage"
import { ProductCard } from "@/components/product/ProductCard"
import { Button, buttonVariants } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { getProductById, getProductsByCategory } from "@/data/products"
import { useAddedFeedback } from "@/hooks/useAddedFeedback"
import { formatPHP } from "@/lib/formatters"
import { getProductBrand, getProductDisplayName } from "@/lib/productDisplay"
import { cn } from "@/lib/utils"
import { useCartStore } from "@/store/cartStore"
import type { Product } from "@/types"

interface ProductDetailContentProps {
  product: Product
}

export function ProductDetail() {
  const { id } = useParams()
  const product = id ? getProductById(id) : undefined

  if (!product) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h1 className="font-heading text-3xl font-medium">Product not found</h1>
        <p className="mt-3 text-sm text-muted-foreground">That product is not in the Court Supply catalog.</p>
        <Link to="/" className={cn(buttonVariants({ variant: "outline" }), "mt-6 rounded-none")}>Back to products</Link>
      </div>
    )
  }

  return <ProductDetailContent key={product.id} product={product} />
}

function ProductDetailContent({ product }: ProductDetailContentProps) {
  const addToCart = useCartStore((state) => state.addToCart)
  const [quantity, setQuantity] = useState(1)
  const { justAdded, showAddedFeedback } = useAddedFeedback()
  const relatedProducts = getProductsByCategory(product.category).filter((item) => item.id !== product.id)
  const categoryUrl = `/?category=${encodeURIComponent(product.category)}`
  const quantityLabelId = "product-quantity-label"

  return (
    <div className="mx-auto max-w-6xl px-4 pt-6 pb-14 sm:px-6 sm:pt-8">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground sm:text-sm">
        <Link to="/" className="hover:underline">Shop</Link>
        <ChevronRightIcon aria-hidden="true" className="size-3" />
        <Link to={categoryUrl} className="hover:underline">{product.category}</Link>
        <ChevronRightIcon aria-hidden="true" className="size-3" />
        <span aria-current="page" className="text-foreground">{getProductDisplayName(product)}</span>
      </nav>

      <div className="mt-6 grid items-start gap-7 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-12">
        <div className="aspect-square bg-white p-5 sm:p-8">
          <ProductImage src={product.image} alt={product.name} category={product.category} />
        </div>
        <div className="min-w-0">
          <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">{getProductBrand(product)}</p>
          <h1 className="mt-2 font-heading text-3xl leading-tight font-medium tracking-[-0.045em] text-primary sm:text-4xl">
            {getProductDisplayName(product)}
          </h1>
          <p className="mt-4 text-xl font-medium tabular-nums">{formatPHP(product.price)}</p>
          <p className="mt-5 text-sm leading-6 text-muted-foreground">{product.description}</p>
          <Separator className="my-6" />
          <div className="flex items-center justify-between gap-4">
            <p id={quantityLabelId} className="text-sm font-medium">Quantity</p>
            <QuantitySelector value={quantity} labelledBy={quantityLabelId} onChange={setQuantity} />
          </div>
          <Button type="button" size="lg" className="mt-4 h-12 w-full rounded-none"
            onClick={() => { addToCart(product, quantity); showAddedFeedback() }}>
            {justAdded ? <><CheckIcon /> Added to bag</> : "Add to bag"}
          </Button>
          <div className="mt-3 flex items-center justify-between gap-3 text-xs text-muted-foreground">
            <p>Illustrative price · No online checkout</p>
            <Link to="/cart" className="shrink-0 font-medium text-primary underline underline-offset-4">View bag</Link>
          </div>
          <p role="status" className="sr-only">{justAdded ? `${product.name} added to bag` : ""}</p>

          <section aria-labelledby="specifications-heading" className="mt-9">
            <h2 id="specifications-heading" className="mb-3 font-heading text-lg font-medium">Specifications</h2>
            <dl className="divide-y divide-border border-y border-border">
              {Object.entries(product.specifications).map(([label, value]) => (
                <div key={label} className="grid grid-cols-2 gap-3 py-3 text-sm">
                  <dt className="text-muted-foreground">{label}</dt><dd className="break-words">{value}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
      </div>

      {relatedProducts.length > 0 && (
        <section aria-labelledby="related-heading" className="mt-14 border-t border-border pt-7 sm:mt-16">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <h2 id="related-heading" className="font-heading text-2xl font-medium tracking-tight">More {product.category.toLowerCase()}</h2>
            <Link to={categoryUrl} className="text-sm font-medium underline underline-offset-4">View all {product.category.toLowerCase()}</Link>
          </div>
          <ul className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
            {relatedProducts.map((item) => <li key={item.id} className="min-w-0"><ProductCard product={item} /></li>)}
          </ul>
        </section>
      )}
    </div>
  )
}
