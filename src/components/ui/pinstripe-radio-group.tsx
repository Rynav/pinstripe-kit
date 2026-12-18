"use client"

import * as React from "react"
import { RadioGroup as RadioPrimitive } from "radix-ui"
import { cn } from "@/lib/utils"
import "./pinstripe.css"

const RadioGroup = RadioPrimitive.Root
function RadioGroupItem({ className, ...props }: React.ComponentProps<typeof RadioPrimitive.Item>) {
  return (
    <RadioPrimitive.Item
      data-slot="radio-group-item"
      className={cn("psk-radio", className)}
      {...props}
    >
      <RadioPrimitive.Indicator />
    </RadioPrimitive.Item>
  )
}

export { RadioGroup, RadioGroupItem }
