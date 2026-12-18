import { useEffect, useRef, useState, type ReactNode } from "react"
import { createRoot } from "react-dom/client"
import { Check, ChevronRight, CodeXml, Copy } from "lucide-react"
import "./index.css"
import {
  Button,
  Card,
  CardContent,
  CardHeader,
  Checkbox,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  NewsBar,
  SiteNav,
  Progress,
  SearchField,
  Slider,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/pinstripe"
import * as examples from "./demos"
import { catalog, search, snippet, type Demo } from "./catalog"

const pages = ["Overview", "Components", "Examples", "Documentation"] as const
const href = (page: string) => "#" + page.toLowerCase()
const command = (items: string[]) =>
  "npx shadcn@latest add " + items.map((name) => "Rynav/pinstripe-kit/" + name).join(" ")

function Header({ page, show }: { page: string; show: (demo: Demo) => void }) {
  const [query, setQuery] = useState("")
  const [selected, setSelected] = useState(0)
  const [open, setOpen] = useState(false)
  const field = useRef<HTMLInputElement>(null)
  const results = search(query)
  function pick(item: Demo) {
    setOpen(false)
    setQuery("")
    setSelected(0)
    show(item)
  }
  useEffect(() => {
    function focusSearch(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault()
        field.current?.focus()
        setOpen(true)
      }
    }
    window.addEventListener("keydown", focusSearch)
    return () => window.removeEventListener("keydown", focusSearch)
  }, [])
  return (
    <header>
      <SiteNav className="navigation" aria-label="Main navigation">
        <a href="#overview" aria-label="Pinstripe Kit home" className="brand">
          <img src="./pinstripe.svg" alt="" width="31" />
        </a>
        {pages.map((p) => (
          <a key={p} href={href(p)} aria-current={page === p ? "page" : undefined}>
            {p}
          </a>
        ))}
        <div
          data-slot="nav-end"
          className="search-box"
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false)
          }}
        >
          <SearchField
            placeholder="Search components"
            aria-label="Search components"
            ref={field}
            role="combobox"
            aria-controls="matches"
            aria-expanded={open}
            aria-autocomplete="list"
            aria-activedescendant={open && results[selected] ? "match-" + selected : undefined}
            onFocus={() => setOpen(true)}
            onClick={() => setOpen(true)}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setOpen(true)
              setSelected(0)
            }}
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                e.preventDefault()
                setOpen(false)
              }
              if (e.key === "Enter" && open && results[selected]) {
                e.preventDefault()
                pick(results[selected])
              }
              if (["ArrowDown", "ArrowUp"].includes(e.key) && results.length) {
                e.preventDefault()
                setOpen(true)
                const index =
                  (selected + (e.key === "ArrowDown" ? 1 : -1) + results.length) % results.length
                setSelected(index)
                document.getElementById("match-" + index)?.scrollIntoView({ block: "nearest" })
              }
            }}
          />
          {open && (
            <div id="matches" role="listbox" aria-label="Components" className="matches">
              {results.map((item, i) => (
                <div
                  key={item[0]}
                  id={"match-" + i}
                  role="option"
                  aria-selected={selected === i}
                  onMouseDown={(e) => e.preventDefault()}
                  onMouseMove={() => setSelected(i)}
                  onClick={() => pick(item)}
                >
                  {item[0]}
                </div>
              ))}
              {!results.length && <p>No components found</p>}
            </div>
          )}
        </div>
      </SiteNav>
    </header>
  )
}

function Arrow() {
  return (
    <span className="arrow">
      <ChevronRight strokeWidth={3} size={12} />
    </span>
  )
}

function Hero() {
  return (
    <section className="hero">
      <div>
        <h1>Pinstripe Kit</h1>
        <p>A shadcn/ui component library inspired by Apple’s early 2000s web design.</p>
        <div className="actions">
          <Button size="lg" asChild>
            <a href="#documentation">Get Started</a>
          </Button>
          <a className="link" href="#components">
            Browse Components <Arrow />
          </a>
        </div>
      </div>
      <img
        alt="White iMac G4 with a blue Aqua desktop, keyboard and speakers"
        width="1536"
        height="1024"
        src="./imac.jpg"
      />
    </section>
  )
}

const headlines = [
  {
    title: "Listen to Aqua Music, a complete example built with all 15 components.",
    href: "./music/",
  },
  {
    title: "Build a preferences panel with Pinstripe Kit.",
    href: "#examples",
  },

  { title: "Add Pinstripe Kit to your project with the shadcn CLI.", href: "#documentation" },
]

function CopyCode({ code, label = "Copy" }: { code: string; label?: string }) {
  const [state, setState] = useState("Copy")
  useEffect(() => {
    if (state === "Copy") return
    const t = setTimeout(() => setState("Copy"), 2000)
    return () => clearTimeout(t)
  }, [state])
  return (
    <div className="code">
      <pre tabIndex={0}>
        <code>{code}</code>
      </pre>
      <Button
        size="sm"
        variant="secondary"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(code)
            setState("Copied")
          } catch {
            setState("Select to copy")
          }
        }}
      >
        {state === "Copied" ? <Check size={13} /> : <Copy size={13} />}
        {state === "Copy" ? label : state}
      </Button>
    </div>
  )
}

function ReviewWarning() {
  return (
    <aside className="review-warning" aria-label="Code review warning">
      <strong>This is straight-up AI slop.</strong> No human has reviewed any of the code.
      Read and test it before using it in production.
    </aside>
  )
}

function CodeDialog({ items, close }: { items: Demo[]; close: () => void }) {
  return (
    <Dialog
      open={items.length > 0}
      onOpenChange={(open) => {
        if (!open) close()
      }}
    >
      {items.length > 0 && (
        <DialogContent className="code-window">
          <CardHeader>
            <DialogTitle>Component Code</DialogTitle>
          </CardHeader>
          <CardContent>
            <DialogDescription>
              Copy a React example after{" "}
              <a href="#documentation" onClick={close}>
                installing Pinstripe Kit
              </a>
              .
            </DialogDescription>
            <ReviewWarning />
            <Tabs defaultValue={items[0][0]}>
              {items.length > 1 && (
                <TabsList aria-label="Code samples">
                  {items.map(([name]) => (
                    <TabsTrigger key={name} value={name}>
                      {name}
                    </TabsTrigger>
                  ))}
                </TabsList>
              )}
              {items.map((item) => {
                const Preview = examples[item[1]]
                const code = snippet(item)
                const dependencies = Array.from(
                  code.matchAll(/from "@\/components\/ui\/pinstripe-([a-z-]+)"/g),
                  (match) => match[1],
                )
                return (
                  <TabsContent key={item[0]} value={item[0]}>
                    <div className="preview">
                      <Preview />
                    </div>
                    <CopyCode code={command(dependencies)} label="Copy install" />
                    <CopyCode code={code} />
                  </TabsContent>
                )
              })}
            </Tabs>
          </CardContent>
        </DialogContent>
      )}
    </Dialog>
  )
}

const featured: [string, number[]][] = [
  ["Buttons", [0]],
  ["Form Controls", [1, 2, 4]],
  ["Sliders & Progress", [5, 6]],
  ["Text Fields", [7, 8]],
  ["Tabs", [9]],
  ["Dialog", [11]],
]
function Gallery({ all, show }: { all: boolean; show: (items: Demo[]) => void }) {
  const list: [string, number[]][] = all
    ? catalog.map(([name], index) => [name, [index]])
    : featured
  return (
    <section className="gallery">
      {!all && (
        <div className="section-title">
          <h2>Featured Components</h2>
          <a href="#components" className="link">
            View all components <Arrow />
          </a>
        </div>
      )}
      <div className="grid-gallery">
        {list.map(([name, indices]) => (
          <Card key={name}>
            <CardHeader>
              <h3>{name}</h3>
              <button
                type="button"
                className="source-button"
                aria-label={"View " + name + " code"}
                title="View code"
                onClick={() => show(indices.map((i) => catalog[i]))}
              >
                <CodeXml size={17} strokeWidth={2.2} />
              </button>
            </CardHeader>
            <CardContent className="sample">
              {indices.map((i) => {
                const DemoComponent = examples[catalog[i][1]]
                return <DemoComponent key={i} />
              })}
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}

function Introduction({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="intro">
      <h1>{title}</h1>
      <p>{children}</p>
    </div>
  )
}

function Docs() {
  return (
    <article className="docs">
      <Introduction title="Documentation">
        Install the collection and customize your first Aqua control.
      </Introduction>
      <ReviewWarning />
      <h2>1. Prepare your project</h2>
      <p>
        Start with a React 19 project using Tailwind CSS 4. If you haven’t configured shadcn/ui yet,
        run this command in your project directory.
      </p>
      <CopyCode code="npx shadcn@latest init" />
      <h2>2. Add Pinstripe Kit</h2>
      <p>
        Install all {catalog.length} components from GitHub with the command below, or{" "}
        <a href="./r/all.json" download>
          download the registry item
        </a>
        .
      </p>
      <CopyCode code={command(["all"])} />
      <p>For just the button and shared theme, use this command instead.</p>
      <CopyCode code={command(["button"])} />
      <h2>3. Use a component</h2>
      <p>
        Import the controls you need. Adjust the import path if you changed the default shadcn
        aliases.
      </p>
      <CopyCode
        code={
          'import { Button } from "@/components/ui/pinstripe-button"\n\nexport function Actions() {\n  return <Button variant="default" size="lg">Continue</Button>\n}'
        }
      />
      <h2>Customize the finish</h2>
      <p>
        Edit <code>--psk-glass</code> and <code>--psk-edge</code> in <code>pinstripe.css</code> to
        change the accent gradient and border. Buttons also accept <code>secondary</code>,{" "}
        <code>graphite</code> and <code>destructive</code> variants.
      </p>
      <a href="#components" className="link">
        Explore the components <Arrow />
      </a>
    </article>
  )
}

function Examples() {
  const [volume, setVolume] = useState([65])
  const [sound, setSound] = useState(true)
  const [alerts, setAlerts] = useState(false)
  const [active, setActive] = useState(false)
  const [progress, setProgress] = useState(0)
  useEffect(() => {
    if (!active) return
    if (progress >= 100) {
      setActive(false)
      return
    }
    const id = setTimeout(() => setProgress((p) => p + 1), 90)
    return () => clearTimeout(id)
  }, [active, progress])
  return (
    <>
      <Introduction title="Examples">
        Explore a complete music store and two smaller examples built with Pinstripe Kit.
      </Introduction>
      <section className="example-music">
        <h2>Aqua Music</h2>
        <p>
          All 15 components in one working music store. Browse nine releases, listen to 20 original
          tracks and save your own playlists.
        </p>
        <Button asChild size="lg">
          <a href="./music/">
            Open Aqua Music <ChevronRight size={15} />
          </a>
        </Button>
      </section>
      <section className="example-grid">
        <Card>
          <CardHeader>Sound Preferences</CardHeader>
          <CardContent>
            <label>
              <Switch checked={sound} onCheckedChange={setSound} /> Play sound effects
            </label>
            <label>
              <Checkbox checked={alerts} onCheckedChange={(v) => setAlerts(v === true)} /> Flash the
              screen for alerts
            </label>
            <p>Output volume · {sound ? volume + "%" : "Muted"}</p>
            <Slider
              disabled={!sound}
              value={volume}
              onValueChange={setVolume}
              aria-label="Output volume"
            />
            <Button
              variant="secondary"
              onClick={() => {
                setAlerts(false)
                setSound(true)
                setVolume([65])
              }}
            >
              Restore Defaults
            </Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>File Transfer</CardHeader>
          <CardContent>
            <p>Simulate copying a 100 MB file to your desktop.</p>
            <Progress value={progress} aria-label="Transfer progress" />
            <p>{progress === 100 ? "Copy complete" : progress + " MB of 100 MB copied"}</p>
            <div className="actions">
              <Button disabled={progress === 100} onClick={() => setActive(!active)}>
                {active ? "Pause" : progress ? "Resume" : "Start Copy"}
              </Button>
              <Button
                variant="secondary"
                onClick={() => {
                  setActive(false)
                  setProgress(0)
                }}
              >
                Reset
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>
    </>
  )
}

function getPage() {
  return pages.find((p) => href(p) === location.hash) ?? pages[0]
}
function App() {
  const [page, setPage] = useState(getPage)
  const [items, show] = useState<Demo[]>([])
  useEffect(() => {
    function navigate() {
      setPage(getPage())
      show([])
      window.scrollTo(0, 0)
    }
    window.addEventListener("hashchange", navigate)
    return () => window.removeEventListener("hashchange", navigate)
  }, [])
  return (
    <>
      <Header page={page} show={(item) => show([item])} />
      <main className="wrap">
        {page === "Overview" && (
          <>
            <Hero />
            <NewsBar items={headlines} aria-label="Announcements" />
            <Gallery all={false} show={show} />
          </>
        )}
        {page === "Components" && (
          <>
            <Introduction title="Components">
              Try all {catalog.length} controls and panels. Use the code button on each example to
              copy its source.
            </Introduction>
            <Gallery all show={show} />
          </>
        )}
        {page === "Examples" && <Examples />}
        {page === "Documentation" && <Docs />}
      </main>
      <footer className="wrap">
        <div>
          {pages.map((p) => (
            <a href={href(p)} key={p}>
              {p}
            </a>
          ))}
        </div>
        <p>
          Pinstripe Kit 1.0 · MIT · <a href="https://github.com/Rynav/pinstripe-kit">GitHub</a>
        </p>
      </footer>
      <CodeDialog items={items} close={() => show([])} />
    </>
  )
}

createRoot(document.getElementById("root")!).render(<App />)
