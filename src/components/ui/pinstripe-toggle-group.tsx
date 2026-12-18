"use client"

import * as React from "react"
import { ToggleGroup as TogglePrimitive } from "radix-ui"
import { cn } from "@/lib/utils"
import "./pinstripe.css"

function ToggleGroup({ className, ...props }: React.ComponentProps<typeof TogglePrimitive.Root>) {
  return <TogglePrimitive.Root className={cn("psk-group", className)} {...props} />
}
function ToggleGroupItem({
  className,
  ...props
}: React.ComponentProps<typeof TogglePrimitive.Item>) {
  return <TogglePrimitive.Item className={cn("psk-segment", className)} {...props} />
}

export { ToggleGroup, ToggleGroupItem }
