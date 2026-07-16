import * as React from "react"
import { cn } from "@/lib/utils"

const Badge = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement> & { variant?: "default" | "gold" | "outline" | "success" | "danger" }>(
  ({ className, variant = "default", ...props }, ref) => {
    const variants = {
      default: "bg-secondary text-secondary-foreground",
      gold: "bg-gold-500/15 text-gold-300 border border-gold-500/30",
      outline: "border border-input text-foreground",
      success: "bg-emerald-500/15 text-emerald-300 border border-emerald-500/30",
      danger: "bg-red-500/15 text-red-300 border border-red-500/30",
    }
    return <div ref={ref} className={cn("inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium", variants[variant], className)} {...props} />
  }
)
Badge.displayName = "Badge"

export { Badge }
