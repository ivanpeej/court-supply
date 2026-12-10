import { Link } from "react-router-dom"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function NotFound() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <p className="text-xs font-medium tracking-[0.24em] text-muted-foreground uppercase">
        404
      </p>
      <h1 className="mt-3 font-heading text-3xl font-medium">Page not found</h1>
      <p className="mt-3 max-w-md text-sm text-muted-foreground">
        That route is not part of the Court Supply storefront.
      </p>
      <Link to="/" className={cn(buttonVariants({ variant: "outline" }), "mt-6")}>
        Back to products
      </Link>
    </div>
  )
}
