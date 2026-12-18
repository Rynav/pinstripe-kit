"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import "./pinstripe.css"

function Card({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="card" className={cn("psk-card", className)} {...props} />
}
function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="card-header" className={cn("psk-bar", className)} {...props} />
}
function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="card-content" className={cn("psk-content", className)} {...props} />
}

export { Card, CardHeader, CardContent }
