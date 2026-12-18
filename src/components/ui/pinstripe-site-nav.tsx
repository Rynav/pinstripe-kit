"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import "./pinstripe.css"

function SiteNav({ className, ...props }: React.ComponentProps<"nav">) {
  return <nav data-slot="site-nav" className={cn("psk-nav", className)} {...props} />
}

export { SiteNav }
