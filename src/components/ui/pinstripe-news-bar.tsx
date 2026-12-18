"use client"

import * as React from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"
import "./pinstripe.css"

type NewsBarProps = React.ComponentProps<"section"> & {
  label?: string
  items: readonly { title: string; href: string }[]
}

function NewsBar({ items, label = "Hot News", className, ...props }: NewsBarProps) {
  const [index, setIndex] = React.useState(0)
  if (!items.length) return null
  const current = items[index % items.length]
  return (
    <section
      data-slot="news-bar"
      aria-label={label}
      className={cn("psk-news", className)}
      {...props}
    >
      <strong>{label}</strong>
      <a aria-live="polite" href={current.href}>
        {current.title}
      </a>
      {items.length > 1 && (
        <div>
          {[-1, 1].map((n) => (
            <button
              type="button"
              key={n}
              aria-label={n === 1 ? "Next headline" : "Previous headline"}
              onClick={() => setIndex((i) => (i + n + items.length) % items.length)}
            >
              {n === 1 ? (
                <ChevronRight size={14} strokeWidth={3} />
              ) : (
                <ChevronLeft size={14} strokeWidth={3} />
              )}
            </button>
          ))}
        </div>
      )}
    </section>
  )
}

export { NewsBar }
