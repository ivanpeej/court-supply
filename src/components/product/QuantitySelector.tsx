import { MinusIcon, PlusIcon } from "lucide-react"
import { Button } from "@/components/ui/button"

export interface QuantitySelectorProps {
  id?: string
  value: number
  onChange: (quantity: number) => void
  min?: number
  max?: number
  labelledBy?: string
}

export function QuantitySelector({
  id,
  value,
  onChange,
  min = 1,
  max = 99,
  labelledBy,
}: QuantitySelectorProps) {
  const canDecrement = value > min
  const canIncrement = value < max

  return (
    <div className="inline-flex items-center gap-1 rounded-none border border-border p-0.5">
      <Button
        type="button"
        variant="ghost"
        size="icon"
        className="rounded-none"
        aria-label="Decrease quantity"
        disabled={!canDecrement}
        onClick={() => {
          if (canDecrement) {
            onChange(value - 1)
          }
        }}
      >
        <MinusIcon />
      </Button>
      <span
        id={id}
        role="status"
        aria-labelledby={labelledBy}
        aria-live="polite"
        className="min-w-8 text-center text-sm font-medium"
      >
        {value}
      </span>
      <Button
        type="button"
        variant="ghost"
        size="icon"
        className="rounded-none"
        aria-label="Increase quantity"
        disabled={!canIncrement}
        onClick={() => {
          if (canIncrement) {
            onChange(value + 1)
          }
        }}
      >
        <PlusIcon />
      </Button>
    </div>
  )
}
