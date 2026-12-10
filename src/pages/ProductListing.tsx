import { useSearchParams } from "react-router-dom"
import { SearchIcon } from "lucide-react"
import { ProductCard } from "@/components/product/ProductCard"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { products } from "@/data/products"
import { getProductBrand } from "@/lib/productDisplay"
import { PRODUCT_CATEGORIES, type ProductCategory } from "@/types"

type SortOption = "featured" | "price-asc" | "price-desc"

const brands = Array.from(new Set(products.map(getProductBrand))).sort()
const sortLabels: Record<SortOption, string> = {
  featured: "Default",
  "price-asc": "Price: low to high",
  "price-desc": "Price: high to low",
}

const categoryDescriptions: Record<ProductCategory, string> = {
  Paddles: "Explore paddles for control, power and all-court play.",
  Bags: "Carry your equipment from practice to match day.",
  Balls: "Pickleballs for training and outdoor play.",
  Accessories: "The small essentials for time on court.",
}

export function ProductListing() {
  const [searchParams, setSearchParams] = useSearchParams()
  const category = PRODUCT_CATEGORIES.find(
    (item) => item === searchParams.get("category"),
  ) ?? "all"
  const brand = brands.find((item) => item === searchParams.get("brand")) ?? "all"
  const search = searchParams.get("q") ?? ""
  const rawSort = searchParams.get("sort")
  const sort: SortOption = rawSort === "price-asc" || rawSort === "price-desc"
    ? rawSort : "featured"

  function setFilter(key: string, value: string, defaultValue = "", replace = false) {
    const next = new URLSearchParams(searchParams)
    if (value === defaultValue) next.delete(key)
    else next.set(key, value)
    setSearchParams(next, { replace })
  }

  const categoryProducts = products.filter(
    (product) => category === "all" || product.category === category,
  )
  const query = search.trim().toLowerCase()
  const visibleProducts = categoryProducts.filter((product) =>
    (brand === "all" || getProductBrand(product) === brand) &&
    `${product.name} ${getProductBrand(product)}`.toLowerCase().includes(query),
  )
  if (sort !== "featured") {
    visibleProducts.sort((a, b) => sort === "price-asc" ? a.price - b.price : b.price - a.price)
  }

  function clearFilters() {
    setSearchParams(category === "all" ? {} : { category })
  }

  return (
    <div>
      <section aria-labelledby="collection-title" className="border-b border-border">
        <div className="mx-auto max-w-6xl px-4 py-9 sm:px-6 sm:py-12">
          <h1 id="collection-title" className="font-heading text-[clamp(2.3rem,5vw,4rem)] leading-[1.05] font-medium tracking-[-0.055em] text-primary">
            {category === "all" ? "Pickleball equipment" : category}
          </h1>
          <p className="mt-3 max-w-lg text-sm leading-6 text-muted-foreground sm:text-base">
            {category === "all" ? "Paddles, court bags, balls and accessories from leading pickleball brands." : categoryDescriptions[category]}
          </p>
        </div>
      </section>

      <section id="catalog" className="mx-auto max-w-6xl scroll-mt-20 px-4 pt-6 pb-14 sm:px-6 sm:pt-8">
        <div className="flex flex-col gap-4 border-b border-border pb-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-wrap items-center gap-3">
            <p className="text-sm font-medium" aria-live="polite">
              {visibleProducts.length} {visibleProducts.length === 1 ? "product" : "products"}
            </p>
            {(brand !== "all" || search || sort !== "featured") && (
              <Button variant="link" type="button" className="h-auto p-0 text-xs" onClick={clearFilters}>
                Reset filters
              </Button>
            )}
          </div>

          <div className="flex flex-wrap gap-2 lg:hidden" aria-label="Product categories">
            {["all", ...PRODUCT_CATEGORIES].map((value) => (
              <Button key={value} size="sm" type="button" className="h-9 rounded-none"
                variant={category === value ? "default" : "outline"}
                aria-pressed={category === value}
                onClick={() => setFilter("category", value, "all")}>
                {value === "all" ? "All" : value}
              </Button>
            ))}
          </div>

          <div className="grid w-full grid-cols-2 gap-2 sm:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_minmax(0,1fr)] lg:max-w-2xl">
            <div className="relative col-span-2 min-w-0 sm:col-span-1">
              <label htmlFor="product-search" className="sr-only">Search by product or brand</label>
              <SearchIcon className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input id="product-search" value={search} onChange={(event) => setFilter("q", event.target.value, "", true)}
                placeholder="Search products" className="h-11 rounded-none bg-transparent pl-9" />
            </div>
            <Select value={brand} onValueChange={(value) => {
              if (typeof value === "string" && (value === "all" || brands.includes(value))) setFilter("brand", value, "all")
            }}>
              <SelectTrigger aria-label="Filter by brand" className="h-11 w-full min-w-0 rounded-none bg-transparent data-[size=default]:h-11">
                <SelectValue>{brand === "all" ? "All brands" : brand}</SelectValue>
              </SelectTrigger>
              <SelectContent alignItemWithTrigger={false}>
                <SelectItem value="all">All brands</SelectItem>
                {brands.map((item) => <SelectItem key={item} value={item}>{item}</SelectItem>)}
              </SelectContent>
            </Select>
            <Select value={sort} onValueChange={(value) => {
              if (value === "featured" || value === "price-asc" || value === "price-desc") setFilter("sort", value, "featured")
            }}>
              <SelectTrigger aria-label="Sort products" className="h-11 w-full min-w-0 rounded-none bg-transparent data-[size=default]:h-11">
                <SelectValue>{sortLabels[sort]}</SelectValue>
              </SelectTrigger>
              <SelectContent alignItemWithTrigger={false}>
                {Object.entries(sortLabels).map(([value, label]) => <SelectItem key={value} value={value}>{label}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
        </div>

        {visibleProducts.length === 0 ? (
          <div className="py-16 text-center">
            <h2 className="font-heading text-2xl font-medium">No products found</h2>
            <p className="mt-2 text-sm text-muted-foreground">Try another search or reset your filters.</p>
            <Button type="button" variant="outline" className="mt-5 rounded-none" onClick={clearFilters}>Reset filters</Button>
          </div>
        ) : (
          <ul className="mt-6 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 lg:grid-cols-3 xl:grid-cols-4">
            {visibleProducts.map((product) => (
              <li key={product.id} className="min-w-0"><ProductCard product={product} /></li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}
