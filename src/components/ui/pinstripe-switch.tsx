"use client"

import * as React from "react"
import { Switch as SwitchPrimitive } from "radix-ui"
import { cn } from "@/lib/utils"
import "./pinstripe.css"

function Switch({ className, ...props }: React.ComponentProps<typeof SwitchPrimitive.Root>) {
  return (
    <SwitchPrimitive.Root data-slot="switch" className={cn("psk-switch", className)} {...props}>
      <SwitchPrimitive.Thumb />
    </SwitchPrimitive.Root>
  )
}

export { Switch }
