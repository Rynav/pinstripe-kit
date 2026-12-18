import { test, expect } from "playwright/test"

test("catalog opens the music store, playback and queue survive navigation", async ({ page }) => {
  await page.goto("/#examples")
  await page.getByText("Open Aqua Music").click()
  const player = page.locator("#player")
  const time = () => page.locator("audio").evaluate((a: HTMLAudioElement) => a.currentTime)
  await page.getByRole("button", { name: "Play Album", exact: true }).click()
  await expect.poll(time).toBeGreaterThan(0.1)
  await player.getByRole("button", { name: "Pause", exact: true }).click()
  await player.getByLabel("Seek").press("End")
  await player.getByLabel("Next song").click()
  await expect(player).toContainText("Cabrillo Highway")
  await expect.poll(time).toBeGreaterThan(0.1)
  await player.getByLabel("Volume", { exact: true }).press("ArrowLeft")
  await expect
    .poll(() => page.locator("audio").evaluate((a: HTMLAudioElement) => a.volume))
    .toBeCloseTo(0.67)
  await page.getByRole("link", { name: "Charts", exact: true }).click()
  await expect(player).toContainText("Cabrillo Highway")
  await expect(page.locator("audio")).toHaveJSProperty("paused", false)
  await page.locator("audio").evaluate((a: HTMLAudioElement) => {
    a.currentTime = a.duration - 0.15
  })
  await expect(player).toContainText("Low Tide")
  await player.getByLabel("Playback settings").click()
  await page.getByRole("radio", { name: "One song" }).check()
  await page.getByText("Done").click()
  await page.locator("audio").evaluate((a: HTMLAudioElement) => {
    a.currentTime = a.duration - 0.15
  })
  await expect.poll(time).toBeLessThan(3)
  await expect(player).toContainText("Low Tide")
  await page.getByLabel("Playback settings").click()
  await page.getByRole("switch").click()
  await page.getByText("Done").click()
  await page.locator("audio").evaluate((a: HTMLAudioElement) => {
    a.currentTime = a.duration - 0.15
  })
  await expect(page.locator("audio")).toHaveJSProperty("paused", true)
})

test("all releases play valid local audio", async ({ page }) => {
  await page.goto("/music/")
  const durations = await page.evaluate(async () =>
    Promise.all(
      Array.from(
        { length: 20 },
        (_, i) =>
          new Promise<number>((resolve, reject) => {
            const a = new Audio("/music/" + (i + 1) + ".mp3")
            a.onloadedmetadata = () => resolve(a.duration)
            a.onerror = () => reject(a.src)
          }),
      ),
    ),
  )
  expect(durations.every((s) => s > 35 && s < 80)).toBe(true)
})

test("releases, search, downloads and saved music", async ({ page }) => {
  await page.goto("/music/")
  await page.getByLabel("Next releases").click()
  await page.getByLabel("List view").click()
  await page.getByText("After Hours", { exact: true }).first().click()
  const dialog = page.getByRole("dialog")
  await dialog.getByText("Add to Library").click()
  await dialog.getByLabel("Favorite Last Train").click()
  const download = page.waitForEvent("download")
  await dialog.getByLabel("Download Last Train").click()
  expect((await download).suggestedFilename()).toContain("Last Train.mp3")
  await page.keyboard.press("Escape")
  await page.getByText("My Library").click()
  await page.reload()
  await expect(page.locator(".shelves")).toContainText("Last Train")
  await expect(page.locator(".album-grid")).toContainText("Night Service")
  await page.getByLabel("Search music").fill("apricot")
  await expect(page.locator(".song-name")).toHaveText("Apricot Sky")
  await page.getByText("Clear Search").click()
  await page.getByText("Charts", { exact: true }).click()
  await page.getByRole("tab", { name: "Albums" }).click()
  await page.getByLabel("Genre").click()
  await page.getByRole("option", { name: "Ambient" }).click()
  await expect(page.locator(".album-list .record")).toHaveCount(2)
})

test("create, edit and delete a persistent playlist with a custom song order", async ({ page }) => {
  await page.goto("/music/")
  await page.getByText("New Playlist", { exact: true }).click()
  const dialog = page.getByRole("dialog")
  await dialog.getByLabel("Playlist name").fill("Test mix")
  await dialog.getByText("First Snow").click()
  await dialog.getByText("Glass Arcade").click()
  await dialog.getByText("Create Playlist").click()
  await expect(page.locator(".mix .song-name")).toHaveText(["First Snow", "Glass Arcade"])
  await page.reload()
  await page.getByText("Play Playlist").click()
  await expect(page.locator("#player")).toContainText("First Snow")
  await page.getByLabel("Edit Test mix").click()
  await dialog.getByText("Saltwater").click()
  await dialog.getByText("Save Changes").click()
  await expect(page.locator(".mix .song-name")).toHaveCount(3)
  await page.getByLabel("Edit Test mix").click()
  await dialog.getByLabel("Delete playlist").click()
  await dialog.getByText("Delete", { exact: true }).click()
  await expect(page.getByText("Test mix")).toHaveCount(0)
})

test("store fits phone, tablet and desktop", async ({ page }) => {
  for (const width of [320, 390, 540, 680, 820, 1080, 1440]) {
    await page.setViewportSize({ width, height: 800 })
    await page.goto("/music/")
    await expect(page.getByText("Featured Album", { exact: true })).toBeVisible()
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
    await page.getByLabel("Feature Overtone").click()
    await page.getByRole("heading", { name: "Overtone" }).click()
    const dialog = page.getByRole("dialog")
    await expect(dialog).toBeVisible()
    expect(await dialog.evaluate((el) => el.scrollWidth - el.clientWidth)).toBe(0)
  }
})

test("shuffle keeps a stable queue and previous returns to the last track", async ({ page }) => {
  await page.goto("/music/")
  const player = page.locator("#player")
  await player.getByLabel("Shuffle").click()
  const labels = await page.locator(".up-next button span").allTextContents()
  expect(new Set(labels).size).toBe(4)
  await player.getByLabel("Next song").click()
  await expect(player).toContainText(labels[1])
  await player.getByLabel("Previous song").click()
  await expect(player).toContainText("Pacific Drive")
})
