"use client"

import * as React from "react"
import { Progress as ProgressPrimitive } from "radix-ui"
import { cn } from "@/lib/utils"
import "./pinstripe.css"

function Progress({
  className,
  value,
  max = 100,
  ...props
}: React.ComponentProps<typeof ProgressPrimitive.Root>) {
  return (
    <ProgressPrimitive.Root
      data-slot="progress"
      value={value}
      max={max}
      className={cn("psk-progress", className)}
      {...props}
    >
      <ProgressPrimitive.Indicator
        style={{ width: value == null ? "35%" : (value / max) * 100 + "%" }}
      />
    </ProgressPrimitive.Root>
  )
}

export { Progress }
