import { useState } from "react"
import { Link, useLocation } from "react-router-dom"
import { MenuIcon, ShoppingBagIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { cn } from "@/lib/utils"
import { selectCartTotalQuantity, useCartStore } from "@/store/cartStore"
import { PRODUCT_CATEGORIES } from "@/types"

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const totalQuantity = useCartStore(selectCartTotalQuantity)
  const location = useLocation()
  const currentCategory = new URLSearchParams(location.search).get("category")
  const links = [
    { label: "Shop all", to: "/", active: location.pathname === "/" && !PRODUCT_CATEGORIES.some((item) => item === currentCategory) },
    ...PRODUCT_CATEGORIES.map((category) => ({
      label: category,
      to: `/?category=${encodeURIComponent(category)}`,
      active: location.pathname === "/" && currentCategory === category,
    })),
  ]

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background text-primary">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-secondary focus:px-3 focus:py-2 focus:text-secondary-foreground"
      >
        Skip to content
      </a>
      <div className="mx-auto grid h-[4.25rem] max-w-6xl grid-cols-[1fr_auto] items-center gap-3 px-4 sm:px-6 lg:grid-cols-[1fr_auto_1fr]">
        <Link
          to="/"
          className="w-fit font-heading text-lg leading-none font-bold tracking-[-0.065em] uppercase sm:text-xl"
        >
          Court Supply<span aria-hidden="true">.</span>
        </Link>
        <nav aria-label="Primary" className="hidden h-full items-center gap-6 lg:flex">
          {links.map((link) => (
            <Link key={link.label} to={link.to} aria-current={link.active ? "page" : undefined}
              className={cn("flex h-full items-center border-b-2 text-sm font-medium transition-colors hover:text-primary", link.active ? "border-primary text-primary" : "border-transparent text-muted-foreground")}>
              {link.label}
            </Link>
          ))}
        </nav>
        <Link to="/cart" className="hidden items-center justify-self-end gap-2 text-sm font-medium lg:inline-flex" aria-label={`Shopping cart, ${totalQuantity} items`}>
          <ShoppingBagIcon className="size-5" />
          Bag ({totalQuantity})
        </Link>
        <div className="flex items-center justify-self-end gap-2 lg:hidden">
          <Link
            to="/cart"
            className="relative inline-flex size-8 items-center justify-center"
            aria-label={
              totalQuantity === 0
                ? "Shopping cart, empty"
                : `Shopping cart, ${totalQuantity} items`
            }
          >
            <ShoppingBagIcon className="size-5" />
            {totalQuantity > 0 ? (
              <Badge className="absolute -top-1 -right-1 bg-secondary px-1.5 text-secondary-foreground">
                {totalQuantity}
              </Badge>
            ) : null}
          </Link>
          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Open menu"
                  className="text-primary hover:bg-muted hover:text-primary"
                />
              }
            >
              <MenuIcon />
            </SheetTrigger>
            <SheetContent side="right" className="bg-background">
              <SheetHeader>
                <SheetTitle>Menu</SheetTitle>
              </SheetHeader>
              <nav aria-label="Mobile" className="flex flex-col gap-4 px-4">
                {links.map((link) => (
                  <Link key={link.label} to={link.to} aria-current={link.active ? "page" : undefined}
                    className="border-b border-border py-2 text-base font-medium"
                    onClick={() => setMenuOpen(false)}>
                    {link.label}
                  </Link>
                ))}
                <Link to="/cart" className="py-2 text-base font-medium" onClick={() => setMenuOpen(false)}>
                  Bag ({totalQuantity})
                </Link>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
