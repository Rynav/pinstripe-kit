import { test, expect } from "playwright/test"
import { execFileSync } from "node:child_process"
import {
  mkdtempSync,
  mkdirSync,
  writeFileSync,
  readFileSync,
  copyFileSync,
  readdirSync,
  rmSync,
} from "node:fs"
import { tmpdir } from "node:os"
import { join, resolve } from "node:path"

test("the shadcn CLI installs into a separate React project", async ({ baseURL }) => {
  test.setTimeout(120000)
  const cwd = mkdtempSync(join(tmpdir(), "pinstripe-consumer-"))
  try {
    mkdirSync(join(cwd, "src/lib"), { recursive: true })
    for (const file of ["components.json", "src/lib/utils.ts"]) copyFileSync(file, join(cwd, file))
    writeFileSync(join(cwd, "src/index.css"), '@import "tailwindcss";\n')
    writeFileSync(
      join(cwd, "tsconfig.json"),
      JSON.stringify({
        compilerOptions: {
          strict: true,
          jsx: "react-jsx",
          target: "ES2022",
          module: "ESNext",
          moduleResolution: "Bundler",
          paths: { "@/*": ["./src/*"] },
        },
        include: ["src"],
      }),
    )
    writeFileSync(
      join(cwd, "package.json"),
      JSON.stringify({
        name: "pinstripe-test",
        private: true,
        dependencies: {
          react: "^19.0.0",
          "react-dom": "^19.0.0",
          "@types/react": "^19.0.0",
          "@types/react-dom": "^19.0.0",
          clsx: "^2.1.1",
          "tailwind-merge": "^3.0.0",
          tailwindcss: "^4.0.0",
        },
      }),
    )
    const install = (name: string) =>
      execFileSync(
        resolve("node_modules/.bin/shadcn"),
        ["add", baseURL + "/r/" + name + ".json", "--yes", "--overwrite"],
        {
          cwd,
          encoding: "utf8",
          env: {
            ...process.env,
            npm_config_audit: "false",
            npm_config_fund: "false",
            npm_config_ignore_scripts: "true",
          },
        },
      )
    install("button")
    const ui = join(cwd, "src/components/ui")
    expect(readdirSync(ui).sort()).toEqual(["pinstripe-button.tsx", "pinstripe.css"])
    writeFileSync(
      join(cwd, "src/button.tsx"),
      'import { Button } from "@/components/ui/pinstripe-button"\nexport const Save=()=> <Button>Save</Button>',
    )
    execFileSync(resolve("node_modules/.bin/tsc"), ["--noEmit"], {
      cwd,
      encoding: "utf8",
      stdio: "inherit",
    })
    install("all")
    expect(readdirSync(ui)).toHaveLength(17)
    expect(readFileSync(join(ui, "pinstripe.css"), "utf8")).toContain("--psk-glass")
    writeFileSync(
      join(cwd, "src/app.tsx"),
      'import { Button, SearchField } from "@/components/ui/pinstripe"\nexport const App=()=> <><Button>Continue</Button><SearchField aria-label="Search" /></>',
    )
    execFileSync(resolve("node_modules/.bin/tsc"), ["--noEmit"], {
      cwd,
      encoding: "utf8",
      stdio: "inherit",
    })
  } finally {
    rmSync(cwd, { recursive: true, force: true })
  }
})
