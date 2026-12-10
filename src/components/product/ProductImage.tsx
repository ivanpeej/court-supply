import { useState } from "react"
import { cn } from "@/lib/utils"
import { getCategoryPlaceholder } from "@/lib/placeholders"
import type { ProductCategory } from "@/types"

export interface ProductImageProps {
  src: string
  alt: string
  category: ProductCategory
  className?: string
}

export function ProductImage({
  src,
  alt,
  category,
  className,
}: ProductImageProps) {
  const placeholder = getCategoryPlaceholder(category)
  const [failedSrc, setFailedSrc] = useState<string | null>(null)
  const displaySrc = failedSrc === src ? placeholder : src

  return (
    <img
      src={displaySrc}
      alt={alt}
      className={cn("size-full bg-white object-contain", className)}
      onError={() => {
        if (displaySrc !== placeholder) {
          setFailedSrc(src)
        }
      }}
    />
  )
}
