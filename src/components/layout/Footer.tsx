import { Link } from "react-router-dom"
import { PRODUCT_CATEGORIES } from "@/types"

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-8 sm:grid-cols-[1fr_1.6fr] sm:px-6">
        <div>
          <Link to="/" className="font-heading text-base font-bold tracking-[-0.06em] text-primary uppercase">Court Supply.</Link>
          <nav aria-label="Footer categories" className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs text-muted-foreground">
            {PRODUCT_CATEGORIES.map((category) => (
              <Link key={category} to={`/?category=${encodeURIComponent(category)}`} className="hover:underline">{category}</Link>
            ))}
          </nav>
        </div>
        <div className="space-y-2 text-xs leading-5 text-muted-foreground">
          <p className="font-medium text-foreground">AIM-FSDAI · Week 8 Mini-project</p>
          <p>Independent academic frontend demonstration. Product prices are illustrative; no purchases or payments are available.</p>
          <p>Not affiliated with or endorsed by the featured brands. Product trademarks and imagery belong to their respective owners.</p>
        </div>
      </div>
    </footer>
  )
}
