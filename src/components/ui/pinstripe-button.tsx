"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"
import { cn } from "@/lib/utils"
import "./pinstripe.css"

const buttonVariants = cva("psk-button", {
  variants: {
    variant: {
      default: "psk-blue",
      secondary: "psk-clear",
      graphite: "psk-graphite",
      destructive: "psk-red",
    },
    size: { sm: "psk-sm", default: "", lg: "psk-lg", icon: "psk-icon" },
  },
  defaultVariants: { variant: "default", size: "default" },
})

function Button({
  asChild,
  variant,
  size,
  className,
  ...props
}: React.ComponentProps<"button"> & VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Component = asChild ? Slot.Root : "button"
  return (
    <Component
      data-slot="button"
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  )
}

export { Button, buttonVariants }
