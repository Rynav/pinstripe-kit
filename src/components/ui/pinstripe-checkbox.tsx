"use client"

import * as React from "react"
import { Checkbox as CheckBoxPrimitive } from "radix-ui"
import { Check, Minus } from "lucide-react"
import { cn } from "@/lib/utils"
import "./pinstripe.css"

function Checkbox({ className, ...props }: React.ComponentProps<typeof CheckBoxPrimitive.Root>) {
  return (
    <CheckBoxPrimitive.Root data-slot="checkbox" className={cn("psk-check", className)} {...props}>
      <CheckBoxPrimitive.Indicator>
        <Check size={17} strokeWidth={3} />
        <Minus size={13} strokeWidth={3} />
      </CheckBoxPrimitive.Indicator>
    </CheckBoxPrimitive.Root>
  )
}

export { Checkbox }
