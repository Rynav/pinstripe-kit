import { useEffect, useState, useRef, createContext, useContext, type ReactNode } from "react"
import { createRoot } from "react-dom/client"
import {
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  Plus,
  Check,
  Heart,
  LayoutGrid,
  List,
  ListMusic,
  Music2,
  Pencil,
  Download,
  Trash2,
} from "lucide-react"
import "../index.css"
import {
  SiteNav,
  NewsBar,
  Button,
  Card,
  CardHeader,
  CardContent,
  SearchField,
  Input,
  Checkbox,
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogClose,
  ToggleGroup,
  ToggleGroupItem,
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from "@/components/ui/pinstripe"
import { Cover, NowPlaying, usePlayer, type Player } from "./player"
import {
  albums,
  songs,
  genres,
  charts,
  byId,
  mixes,
  onAlbum,
  time,
  useStored,
  type Album,
  type Song,
  type Playlist,
} from "./records"
import "./music.css"

const sections = [
  ["store", "Store"],
  ["charts", "Charts"],
  ["library", "My Library"],
  ["playlists", "Playlists"],
]
const headlines = [
  {
    title: "Take the scenic route with Coastal Drive, a six-song road trip playlist.",
    href: "#playlists/road",
  },
  { title: "See where Pacific Drive landed on the Top Songs chart.", href: "#charts" },
  {
    title: "Slow down with Quiet Hours, a collection of ambient instrumentals.",
    href: "#playlists/study",
  },
]
function useCollection() {
  const [library, setLibrary] = useStored<number[]>("library", [])
  const [favorites, setFavorites] = useStored<number[]>("favorites", [])
  const [lists, setLists] = useStored("lists", mixes)
  const [editing, edit] = useState<Playlist | null>(null)
  const [detail, open] = useState<Album | null>(null)
  const player = usePlayer()
  function create() {
    edit({ id: crypto.randomUUID(), name: "", tracks: [] })
  }
  return {
    library,
    setLibrary,
    favorites,
    setFavorites,
    lists,
    setLists,
    editing,
    edit,
    detail,
    open,
    player,
    create,
  }
}

const MusicContext = createContext<ReturnType<typeof useCollection> | null>(null)
function useMusic() {
  return useContext(MusicContext)!
}

function Icon({ active }: { active: boolean }) {
  return active ? <Pause size={13} fill="currentColor" /> : <Play size={13} fill="currentColor" />
}
function playLabel(song: Song, p: Player) {
  return (song === p.song && p.playing ? "Pause " : "Play ") + song.name
}
function flip(list: number[], id: number) {
  return list.includes(id) ? list.filter((n) => n !== id) : [...list, id]
}

function SaveAlbum({ album }: { album: Album }) {
  const { library, setLibrary } = useMusic()
  const added = library.includes(album.id)
  return (
    <Button
      variant="secondary"
      aria-pressed={added}
      onClick={() => setLibrary(flip(library, album.id))}
      title={added ? "Remove album from library" : "Save album to library"}
    >
      {added ? <Check size={15} /> : <Plus size={15} />}
      {added ? "In Library" : "Add to Library"}
    </Button>
  )
}
function PlayListButton({ tracks, label }: { tracks: Song[]; label: string }) {
  const { player: p } = useMusic()
  const inQueue = tracks.length === p.queue.length && tracks.every((s, i) => s === p.queue[i])
  const active = p.playing && inQueue
  return (
    <Button
      onClick={() =>
        inQueue && !p.audio.current?.ended ? p.toggle() : p.play(tracks[0], tracks, true)
      }
    >
      <Icon active={active} />
      {active ? "Pause" : label}
    </Button>
  )
}

function Spotlight() {
  const featured = [albums[0], albums[1], albums[4]]
  const [slide, setSlide] = useState(0)
  const album = featured[slide]
  const { open } = useMusic()
  return (
    <section className={"spotlight feature-" + slide} aria-label="Featured albums">
      {slide !== 0 && (
        <button
          aria-label={"Show " + album.title}
          className="feature-cover"
          onClick={() => open(album)}
        >
          <Cover album={album} />
        </button>
      )}
      <div className="spot-copy">
        <p className="eyebrow">Featured Album</p>
        <h1>
          <button onClick={() => open(album)}>{album.title}</button>
        </h1>
        <p className="artist">{album.artist}</p>
        <div className="buttons">
          <PlayListButton tracks={onAlbum(album)} label="Play Album" />
          <SaveAlbum album={album} />
        </div>
      </div>
      <div className="spot-dots">
        {featured.map((a, i) => (
          <button
            key={a.id}
            onClick={() => setSlide(i)}
            aria-pressed={slide === i}
            aria-label={"Feature " + a.title}
          />
        ))}
      </div>
    </section>
  )
}

function AlbumGrid({ items, view = "grid" }: { items: Album[]; view?: string }) {
  const { open } = useMusic()
  return (
    <div className={"album-" + view}>
      {items.map((album) => (
        <div key={album.id} className="record">
          <button className="record-main" onClick={() => open(album)}>
            <Cover album={album} />
            <span>
              <strong>{album.title}</strong>
              <span>{album.artist}</span>
            </span>
          </button>
          {view === "list" && <SaveAlbum album={album} />}
        </div>
      ))}
    </div>
  )
}

function Releases() {
  const [page, setPage] = useState(0)
  const [view, setView] = useState("grid")
  return (
    <Card className="releases">
      <CardHeader>
        <h2>New Releases</h2>
        <div className="release-options">
          <ToggleGroup
            type="single"
            value={view}
            aria-label="Release view"
            onValueChange={(v) => v && setView(v)}
          >
            <ToggleGroupItem value="grid" aria-label="Grid view">
              <LayoutGrid size={14} fill="currentColor" />
            </ToggleGroupItem>
            <ToggleGroupItem value="list" aria-label="List view">
              <List size={16} />
            </ToggleGroupItem>
          </ToggleGroup>
          <div className="paging">
            <Button
              size="icon"
              variant="secondary"
              aria-label="Previous releases"
              onClick={() => setPage(1 - page)}
            >
              <ChevronLeft size={14} strokeWidth={3} />
            </Button>
            <Button
              size="icon"
              variant="secondary"
              aria-label="Next releases"
              onClick={() => setPage(1 - page)}
            >
              <ChevronRight size={14} strokeWidth={3} />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <AlbumGrid items={albums.slice(page * 4 + 1, page * 4 + 5)} view={view} />
      </CardContent>
    </Card>
  )
}

function Tracks({ items, compact = false }: { items: Song[]; compact?: boolean }) {
  const { player: p, open, favorites, setFavorites } = useMusic()
  return (
    <ol className={"songs" + (compact ? " compact" : "")}>
      {items.map((s, i) => {
        const active = p.playing && s === p.song
        const saved = favorites.includes(s.id)
        return (
          <li key={s.id} data-active={active}>
            <span className="number">{i + 1}</span>
            <button
              className="song-play"
              aria-label={playLabel(s, p)}
              onClick={() => p.toggle(s, items)}
            >
              <Icon active={active} />
            </button>
            <button className="song-name" onClick={() => p.toggle(s, items)}>
              {s.name}
            </button>
            {!compact && (
              <>
                <span className="song-artist">{s.album.artist}</span>
                <button className="album-link" onClick={() => open(s.album)}>
                  {s.album.title}
                </button>
              </>
            )}
            <span className="song-time">{time(s.duration)}</span>
            <button
              className="favorite"
              aria-label={"Favorite " + s.name}
              aria-pressed={saved}
              onClick={() => setFavorites(flip(favorites, s.id))}
            >
              <Heart size={15} fill={saved ? "currentColor" : "none"} />
            </button>
            {compact && (
              <a
                className="download"
                href={"./" + s.id + ".mp3"}
                download={s.album.artist + " - " + s.name + ".mp3"}
                aria-label={"Download " + s.name}
                title="Download MP3"
              >
                <Download size={15} />
              </a>
            )}
          </li>
        )
      })}
    </ol>
  )
}

function ChartPanel({ short = false }: { short?: boolean }) {
  const [genre, setGenre] = useState("All Genres")
  const ranked = charts.filter((s) => genre === "All Genres" || s.album.genre === genre)
  const records = [...new Set(ranked.map((s) => s.album))]
  return (
    <Card className="chart">
      <Tabs defaultValue="songs">
        <CardHeader>
          <h2>Top Charts</h2>
          <TabsList aria-label="Chart type">
            <TabsTrigger value="songs">Songs</TabsTrigger>
            <TabsTrigger value="albums">Albums</TabsTrigger>
          </TabsList>
          <Select value={genre} onValueChange={setGenre}>
            <SelectTrigger aria-label="Genre">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {["All Genres", ...genres].map((g) => (
                <SelectItem key={g} value={g}>
                  {g}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </CardHeader>
        <TabsContent value="songs">
          <div className="song-heading">
            <span>#</span>
            <span />
            <span>Song</span>
            <span>Artist</span>
            <span>Album</span>
            <span>Time</span>
          </div>
          <Tracks items={short ? ranked.slice(0, 7) : ranked} />
        </TabsContent>
        <TabsContent value="albums">
          <AlbumGrid items={short ? records.slice(0, 4) : records} view="list" />
        </TabsContent>
      </Tabs>
      {short && (
        <div className="panel-bottom">
          <a href="#charts">
            View full charts <ChevronRight size={12} />
          </a>
        </div>
      )}
    </Card>
  )
}

function AlbumDetail({ album }: { album: Album }) {
  const tracks = onAlbum(album)
  return (
    <>
      <CardHeader>
        <DialogTitle>Album Details</DialogTitle>
      </CardHeader>
      <CardContent>
        <div className="album-meta">
          <Cover album={album} />
          <div>
            <h2>{album.title}</h2>
            <p>{album.artist}</p>
            <small>
              {album.genre} · {tracks.length} songs ·{" "}
              {time(tracks.reduce((t, s) => t + s.duration, 0))}
            </small>
            <div className="buttons">
              <PlayListButton tracks={tracks} label="Play Album" />
              <SaveAlbum album={album} />
            </div>
          </div>
        </div>
        <DialogDescription>{album.notes}</DialogDescription>
        <Tracks items={tracks} compact />
      </CardContent>
    </>
  )
}

function Panel({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Card>
      <CardHeader>
        <h2>{title}</h2>
      </CardHeader>
      {children}
    </Card>
  )
}
function Saved() {
  const { library, favorites } = useMusic()
  return (
    <>
      <Panel title="Saved Albums">
        {library.length ? (
          <CardContent>
            <AlbumGrid items={library.map((id) => albums[id])} />
          </CardContent>
        ) : (
          <p className="empty">
            Select Add to Library on an album in the <a href="#store">Store</a> to keep it here.
          </p>
        )}
      </Panel>
      <Panel title="Favorite Songs">
        {favorites.length ? (
          <Tracks items={favorites.map(byId)} />
        ) : (
          <p className="empty">
            Click the heart beside a song in <a href="#charts">Charts</a> to save it here.
          </p>
        )}
      </Panel>
    </>
  )
}

function Results({ term }: { term: string }) {
  const match = (s: string) => s.toLowerCase().includes(term.toLowerCase())
  const found = albums.filter((a) => match(a.artist + " " + a.title + " " + a.genre))
  const tracks = songs.filter((s) => found.includes(s.album) || match(s.name))
  if (!tracks.length)
    return <p className="empty">No results for “{term}”. Try a song, artist or genre.</p>
  return (
    <>
      {found.length > 0 && (
        <Panel title="Albums">
          <CardContent>
            <AlbumGrid items={found} />
          </CardContent>
        </Panel>
      )}
      <Panel title="Songs">
        <Tracks items={tracks} />
      </Panel>
    </>
  )
}

function PlaylistEditor({ list }: { list: Playlist }) {
  const { lists, setLists, edit } = useMusic()
  const [name, rename] = useState(list.name)
  const [ids, setIds] = useState(list.tracks)
  const [confirm, setConfirm] = useState(false)
  const existing = lists.includes(list)
  function save() {
    const updated = { id: list.id, name: name.trim(), tracks: ids }
    setLists(existing ? lists.map((l) => (l === list ? updated : l)) : [...lists, updated])
    edit(null)
    location.hash = "playlists/" + list.id
  }
  return (
    <>
      <CardHeader>
        <DialogTitle>
          {confirm ? "Delete Playlist" : existing ? "Edit Playlist" : "New Playlist"}
        </DialogTitle>
      </CardHeader>
      <CardContent>
        {confirm ? (
          <>
            <DialogDescription>
              Delete “{list.name}” from this device? Your saved albums and favorite songs will stay
              in your library.
            </DialogDescription>
            <div className="dialog-buttons">
              <Button variant="secondary" onClick={() => setConfirm(false)}>
                Cancel
              </Button>
              <Button
                variant="destructive"
                onClick={() => {
                  setLists(lists.filter((l) => l !== list))
                  edit(null)
                  location.hash = "playlists"
                }}
              >
                Delete
              </Button>
            </div>
          </>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault()
              save()
            }}
          >
            <label>
              Playlist name
              <Input
                autoFocus
                required
                maxLength={45}
                value={name}
                onChange={(e) => rename(e.target.value)}
                placeholder="My mix"
              />
            </label>
            <DialogDescription>
              Select songs in playback order. {ids.length} of {songs.length} selected.
            </DialogDescription>
            <div className="picker">
              {songs.map((s) => (
                <label key={s.id}>
                  <Checkbox
                    checked={ids.includes(s.id)}
                    onCheckedChange={() => setIds(flip(ids, s.id))}
                  />
                  {s.name}
                  <small>{s.album.artist}</small>
                </label>
              ))}
            </div>
            <div className="dialog-buttons">
              {existing && (
                <button
                  type="button"
                  className="delete"
                  onClick={() => setConfirm(true)}
                  aria-label="Delete playlist"
                >
                  <Trash2 size={16} />
                </button>
              )}
              <DialogClose asChild>
                <Button type="button" variant="secondary">
                  Cancel
                </Button>
              </DialogClose>
              <Button disabled={!ids.length || !name.trim()} type="submit">
                {existing ? "Save Changes" : "Create Playlist"}
              </Button>
            </div>
          </form>
        )}
      </CardContent>
    </>
  )
}

function PlaylistPanel({ id, onSelect }: { id?: string; onSelect: () => void }) {
  const { lists, create } = useMusic()
  const selected = lists.find((l) => l.id === id)
  return (
    <Card className="playlists">
      <CardHeader>
        <h2>My Playlists</h2>
        <button className="utility" aria-label="Create a playlist" onClick={create}>
          <Plus size={18} />
        </button>
      </CardHeader>
      {lists.map((l) => (
        <a
          onClick={onSelect}
          href={"#playlists/" + l.id}
          key={l.id}
          aria-current={l === selected ? "page" : undefined}
        >
          <ListMusic size={17} />
          <span>{l.name}</span>
          <small>
            {l.tracks.length} {l.tracks.length === 1 ? "song" : "songs"}
          </small>
        </a>
      ))}
      <div className="panel-bottom">
        <Button size="sm" variant="secondary" onClick={create}>
          <Plus size={13} />
          New Playlist
        </Button>
      </div>
    </Card>
  )
}

function Playlists({ id }: { id?: string }) {
  const { lists, edit, create } = useMusic()
  const selected = lists.find((l) => l.id === id)
  if (!lists.length)
    return (
      <div className="empty">
        <Button onClick={create}>Create your first playlist</Button>
      </div>
    )
  return (
    <>
      {(selected ? [selected] : lists).map((l) => (
        <Card key={l.id} className="mix">
          <CardHeader>
            <h2>{l.name}</h2>
            <button aria-label={"Edit " + l.name} onClick={() => edit(l)} className="utility">
              <Pencil size={15} />
            </button>
          </CardHeader>
          <Tracks items={l.tracks.map(byId)} />
          <div className="panel-bottom">
            <PlayListButton tracks={l.tracks.map(byId)} label="Play Playlist" />
          </div>
        </Card>
      ))}
    </>
  )
}

function App() {
  const data = useCollection()
  const [hash, setHash] = useState(location.hash)
  const [query, setQuery] = useState("")
  const field = useRef<HTMLInputElement>(null)
  const [page, id] = hash.slice(1).split("/")
  const active = sections.find(([key]) => page === key) ?? sections[0]
  const term = query.trim()
  const store = !term && active[0] === "store"
  const news = headlines.filter((headline) => {
    const mix = mixes.find((m) => headline.href === "#playlists/" + m.id)
    return (
      !mix ||
      data.lists.some(
        (l) => l.id === mix.id && l.name === mix.name && l.tracks.length === mix.tracks.length,
      )
    )
  })
  useEffect(() => {
    function navigate() {
      setHash(location.hash)
      setQuery("")
      window.scrollTo(0, 0)
    }
    function shortcut(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === "k" && !document.querySelector('[role="dialog"]')) {
        e.preventDefault()
        field.current?.focus()
      }
    }
    window.addEventListener("hashchange", navigate)
    window.addEventListener("keydown", shortcut)
    return () => {
      window.removeEventListener("hashchange", navigate)
      window.removeEventListener("keydown", shortcut)
    }
  }, [])
  useEffect(() => {
    document.title = "Aqua Music — " + (term ? "Search" : active[1])
  }, [active, term])
  return (
    <MusicContext.Provider value={data}>
      <header>
        <SiteNav
          className="navigation music-nav"
          aria-label="Music navigation"
          onClick={(e) => {
            if ((e.target as HTMLElement).closest("a")) setQuery("")
          }}
        >
          <a href="#store" className="brand">
            <img src="./note.svg" alt="" />
            Aqua Music
          </a>
          {sections.map(([key, title]) => (
            <a
              key={key}
              href={"#" + key}
              aria-current={!term && active[0] === key ? "page" : undefined}
            >
              {title}
            </a>
          ))}
          <div data-slot="nav-end" className="search-box">
            <SearchField
              ref={field}
              aria-label="Search music"
              placeholder="Search music"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Escape") setQuery("")
              }}
            />
          </div>
        </SiteNav>
      </header>
      <main className="wrap shop">
        {store ? (
          <>
            <Spotlight />
            <NewsBar items={news} />
          </>
        ) : (
          <div className="page-title">
            <h1>{term ? "Search Results" : active[1]}</h1>
            {term ? (
              <Button variant="secondary" onClick={() => setQuery("")}>
                Clear Search
              </Button>
            ) : (
              <a href="#store">Back to Store</a>
            )}
          </div>
        )}
        <div className="store-layout">
          <div className="shelves">
            {store ? (
              <>
                <Releases />
                <ChartPanel short />
              </>
            ) : term ? (
              <Results term={term} />
            ) : page === "charts" ? (
              <ChartPanel />
            ) : page === "library" ? (
              <Saved />
            ) : (
              <Playlists id={id} />
            )}
          </div>
          <aside>
            <NowPlaying player={data.player} open={data.open} />
            <PlaylistPanel id={id} onSelect={() => setQuery("")} />
            <Panel title="Play Queue">
              <ol className="up-next">
                {data.player.order.map((s) => (
                  <li key={s.id}>
                    <button
                      aria-current={data.player.song === s}
                      onClick={() => data.player.toggle(s)}
                    >
                      {data.player.song === s ? <Music2 size={14} /> : <Play size={12} />}
                      <span>{s.name}</span>
                      <small>{time(s.duration)}</small>
                    </button>
                  </li>
                ))}
              </ol>
            </Panel>
          </aside>
        </div>
      </main>
      <footer className="wrap">
        <div>
          <a href="#store" onClick={() => setQuery("")}>
            Music Store
          </a>
          <a href="../#examples">Pinstripe Kit Examples</a>
          <a href="../#components">Component Library</a>
        </div>
        <p>Aqua Music · A Pinstripe Kit sample store with original instrumental recordings.</p>
      </footer>
      <Dialog open={!!data.detail} onOpenChange={(v) => !v && data.open(null)}>
        <DialogContent className="music-dialog detail">
          {data.detail && <AlbumDetail album={data.detail} />}
        </DialogContent>
      </Dialog>
      <Dialog open={!!data.editing} onOpenChange={(v) => !v && data.edit(null)}>
        <DialogContent className="music-dialog">
          {data.editing && <PlaylistEditor list={data.editing} />}
        </DialogContent>
      </Dialog>
    </MusicContext.Provider>
  )
}
createRoot(document.getElementById("root")!).render(<App />)
