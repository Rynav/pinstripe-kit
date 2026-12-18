"use client"

import * as React from "react"
import { Slider as SliderPrimitive } from "radix-ui"
import { cn } from "@/lib/utils"
import "./pinstripe.css"

function Slider({
  className,
  value,
  defaultValue,
  min = 0,
  max = 100,
  "aria-label": label,
  ...props
}: React.ComponentProps<typeof SliderPrimitive.Root>) {
  const values = value ?? defaultValue ?? [min]
  return (
    <SliderPrimitive.Root
      data-slot="slider"
      className={cn("psk-slider", className)}
      value={value}
      defaultValue={defaultValue}
      min={min}
      max={max}
      {...props}
    >
      <SliderPrimitive.Track>
        <SliderPrimitive.Range />
      </SliderPrimitive.Track>
      {values.map((_, i) => (
        <SliderPrimitive.Thumb
          key={i}
          aria-label={values.length > 1 && label ? label + " " + (i + 1) : label}
        />
      ))}
    </SliderPrimitive.Root>
  )
}

export { Slider }
