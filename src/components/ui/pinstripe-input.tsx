"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import "./pinstripe.css"

function Input({ className, ...props }: React.ComponentProps<"input">) {
  return <input data-slot="input" className={cn("psk-input", className)} {...props} />
}

export { Input }
