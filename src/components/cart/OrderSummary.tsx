import { Link } from "react-router-dom"
import { buttonVariants } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { formatPHP } from "@/lib/formatters"
import { cn } from "@/lib/utils"

export interface OrderSummaryProps {
  itemCount: number
  subtotal: number
}

export function OrderSummary({ itemCount, subtotal }: OrderSummaryProps) {
  return (
    <Card className="h-fit rounded-none bg-transparent py-5 ring-border lg:sticky lg:top-24">
      <CardHeader className="px-5">
        <CardTitle className="text-lg">Order summary</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4 px-5">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Items</span><span className="tabular-nums">{itemCount}</span>
        </div>
        <Separator />
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <span className="text-sm font-medium">Subtotal</span>
          <span className="text-xl font-medium tabular-nums">{formatPHP(subtotal)}</span>
        </div>
        <p className="text-xs leading-5 text-muted-foreground">Academic demonstration only. Prices are illustrative; purchases and payments are unavailable.</p>
        <Link to="/" className={cn(buttonVariants({ variant: "outline" }), "h-11 w-full rounded-none")}>Continue shopping</Link>
      </CardContent>
    </Card>
  )
}
