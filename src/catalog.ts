import * as examples from "./demos"
import demoSource from "./demos.tsx?raw"

export const catalog = [
  ["Buttons", "Buttons", "default secondary graphite disabled action"],
  ["Checkbox", "Checkboxes", "check form controls"],
  ["Radio Group", "Radios", "options form controls"],
  ["Switch", "Switches", "toggle form controls"],
  ["Select", "Menu", "dropdown menu form controls"],
  ["Slider", "Range", "sliders range volume"],
  ["Progress", "Loading", "loading bar"],
  ["Input", "Fields", "text fields"],
  ["Search Field", "SearchDemo", "text fields input"],
  ["Tabs", "TabDemo", "preferences"],
  ["Toggle Group", "Segments", "segmented controls alignment"],
  ["Dialog", "DialogDemo", "modal window"],
  ["Card", "Panel", "panel header"],
  ["Site Navigation", "Navigation", "silver tabs links"],
  ["News Bar", "Headlines", "hot news ticker headlines"],
] as const satisfies readonly [string, keyof typeof examples, string][]

export type Demo = (typeof catalog)[number]
export function search(term: string) {
  return catalog.filter(([title, , tags]) =>
    (title + " " + tags).toLowerCase().includes(term.trim().toLowerCase()),
  )
}

// Keep snippets synchronized with the rendered demos, including their imports.
export function snippet([, name]: Demo) {
  const example = demoSource.split("export function ").find((part) => part.startsWith(name + "("))!
  const code = "export function " + example.trim()
  const imports = Array.from(demoSource.matchAll(/import\s*\{([^}]+)\}\s*from\s*"([^"]+)"/g))
    .map(([, names, path]) => {
      const used = names
        .split(",")
        .map((n) => n.trim())
        .filter((n) => n && new RegExp("\\b" + n + "\\b").test(code))
      return used.length ? "import { " + used.join(", ") + ' } from "' + path + '"' : ""
    })
    .filter(Boolean)
  return ['"use client"', ...imports, "", code].join("\n")
}
