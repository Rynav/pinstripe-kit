"use client"

import * as React from "react"
import { Search } from "lucide-react"
import { Input } from "./pinstripe-input"

function SearchField(props: React.ComponentProps<typeof Input>) {
  return (
    <span className="psk-search">
      <Search size={14} aria-hidden />
      <Input type="search" {...props} />
    </span>
  )
}

export { SearchField }
