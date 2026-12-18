import { test, expect } from "playwright/test"
import { execFileSync } from "node:child_process"
import { readFileSync } from "node:fs"
import ts from "typescript"

test("registry source matches the live library", async ({ request }) => {
  const response = await request.get("/r/all.json")
  const registry = await response.json()
  expect(registry.files).toHaveLength(17)
  for (const file of registry.files) expect(file.content).toBe(readFileSync(file.path, "utf8"))
})

test("install preview via shadcn", async ({ baseURL }) => {
  const result = execFileSync(
    "node_modules/.bin/shadcn",
    ["add", baseURL + "/r/all.json", "--dry-run", "-y"],
    { encoding: "utf8" },
  )
  expect(result).toContain("pinstripe.tsx")
  expect(result).toContain("pinstripe.css")
})

test("news, inputs and keyboard interaction", async ({ page }) => {
  await page.goto("/")
  await page.getByLabel("Next headline").click()
  await expect(page.getByRole("region", { name: "Announcements" })).toContainText("preferences")
  await page.getByLabel("Previous headline").click()
  await page.getByText("Unchecked", { exact: true }).click()
  await expect(page.getByRole("checkbox", { name: "Unchecked" })).toBeChecked()
  await page.getByRole("radio", { name: "Option 2" }).check()
  await expect(page.getByRole("radio", { name: "Option 1" })).not.toBeChecked()
  await page.getByLabel("Appearance").click()
  await page.getByRole("option", { name: "Silver" }).click()
  await expect(page.getByLabel("Appearance")).toContainText("Silver")
  // Radix restores focus to the trigger after the menu unmounts.
  await expect(page.getByLabel("Appearance")).toBeFocused()
  const slider = page.getByRole("slider")
  await slider.press("ArrowRight")
  await expect(slider).toHaveAttribute("aria-valuenow", "41")
  await page.getByRole("tab", { name: "Sound" }).click()
  await page.getByRole("switch").click()
  await expect(page.getByRole("switch")).not.toBeChecked()
  await page.getByRole("button", { name: "Open Dialog" }).click()
  await expect(page.getByRole("dialog")).toBeVisible()
  await page.keyboard.press("Escape")
  await expect(page.getByRole("dialog")).toHaveCount(0)
})

test("search, copy and navigation", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"])
  await page.goto("/")
  await expect(page.getByLabel("Search components")).toBeVisible()
  await page.keyboard.press("Control+k")
  await expect(page.getByLabel("Search components")).toBeFocused()
  await page.keyboard.type("slider")
  await expect(page.getByRole("option", { name: "Slider" })).toBeVisible()
  await page.keyboard.press("Enter")
  const dialog = page.getByRole("dialog")
  await expect(dialog.getByRole("slider")).toBeVisible()
  await expect(dialog.getByText("No human has reviewed any of the code.")).toBeVisible()
  await dialog.getByRole("button", { name: "Copy", exact: true }).click()
  const code = await page.evaluate(() => navigator.clipboard.readText())
  expect(code).toContain('import { Slider } from "@/components/ui/pinstripe-slider"')
  await dialog.getByText("installing Pinstripe Kit").click()
  await expect(page.locator("main").getByText("No human has reviewed any of the code.")).toBeVisible()
  await expect(page.locator("main")).toContainText("npx shadcn@latest add")
  await page.getByRole("navigation").getByText("Examples").click()
  await page.getByText("Start Copy").click()
  await expect(page.getByRole("progressbar")).not.toHaveAttribute("aria-valuenow", "0")
  await page.getByText("Pause").click()
  await page.getByText("Reset").click()
  await expect(page.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "0")
})

test("all 15 code examples compile independently", async ({ page }) => {
  await page.goto("/#components")
  const triggers = page.getByTitle("View code")
  await expect(triggers).toHaveCount(15)
  const files = new Map<string, string>()
  for (const [index, trigger] of (await triggers.all()).entries()) {
    await trigger.click()
    const code = await page.locator("pre code").last().innerText()
    files.set(process.cwd() + "/src/sample-" + index + ".tsx", code)
    await page.keyboard.press("Escape")
  }
  const { options } = ts.parseJsonConfigFileContent(
    ts.readConfigFile("tsconfig.json", ts.sys.readFile).config,
    ts.sys,
    process.cwd(),
  )
  const host = ts.createCompilerHost(options)
  const read = host.readFile
  host.readFile = (path) => files.get(path) ?? read(path)
  const program = ts.createProgram([...files.keys()], options, host)
  expect(ts.getPreEmitDiagnostics(program).map((d) => d.messageText)).toEqual([])
})

test("catalog fits desktop, tablet and phone", async ({ page }) => {
  for (const width of [1280, 790, 680, 390, 320]) {
    await page.setViewportSize({ width, height: 800 })
    for (const hash of ["overview", "components", "documentation", "examples"]) {
      await page.goto("/#" + hash)
      await expect(
        page.getByRole("navigation", { name: "Main navigation" }).locator('[aria-current="page"]'),
      ).toHaveAttribute("href", "#" + hash)
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
    }
  }
})
