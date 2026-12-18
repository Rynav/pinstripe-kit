import { useState, useRef, useEffect } from "react"
import {
  Settings,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  Shuffle,
  Repeat,
  Repeat1,
} from "lucide-react"
import {
  Button,
  Card,
  CardHeader,
  CardContent,
  Progress,
  Slider,
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogClose,
  RadioGroup,
  RadioGroupItem,
  Switch,
} from "@/components/ui/pinstripe"
import { albums, onAlbum, time, useStored, type Song, type Album } from "./records"

export function Cover({ album }: { album: Album }) {
  const index = album.id - 1
  return (
    <span
      aria-hidden
      className={"cover " + (index < 0 ? "coast" : "sheet")}
      style={
        index < 0
          ? undefined
          : {
              backgroundPosition:
                ((index % 4) * 100) / 3 + "% " + Math.floor(index / 4) * 100 + "%",
            }
      }
    >
      {index < 0 && <span>Pacific Drive</span>}
    </span>
  )
}

const file = (s: Song) => "./" + s.id + ".mp3"
// Keep the current track first when switching into shuffle mode.
function shuffled(songs: Song[], current: Song) {
  const rest = songs.filter((s) => s !== current)
  for (let i = rest.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[rest[i], rest[j]] = [rest[j], rest[i]]
  }
  return [current, ...rest]
}
export function usePlayer() {
  const audio = useRef<HTMLAudioElement>(null)
  const [queue, setQueue] = useState(() => onAlbum(albums[0]))
  const [song, setSong] = useState(queue[0])
  const [playing, setPlaying] = useState(false)
  const [volume, setVolume] = useStored("volume", 68)
  const [muted, setMuted] = useState(false)
  const [autoplay, setAutoplay] = useStored("autoplay", true)
  const [repeat, setRepeat] = useStored("repeat", "off")
  const [shuffle, setShuffle] = useStored("shuffle", false)
  const [order, setOrder] = useState(() => (shuffle ? shuffled(queue, song) : queue))
  function changeShuffle(enabled: boolean) {
    setShuffle(enabled)
    setOrder(enabled ? shuffled(queue, song) : queue)
  }
  // Manage the audio source in one place. React assigning it again during
  // a track change would restart loading and interrupt the play request.
  useEffect(() => {
    if (audio.current) audio.current.src = file(onAlbum(albums[0])[0])
  }, [])
  const [error, setError] = useState("")
  useEffect(() => {
    if (audio.current) audio.current.volume = volume / 100
  }, [volume])
  async function play(next: Song, list: Song[] = queue, reset = false) {
    const el = audio.current!
    if (list !== queue) {
      setQueue(list)
      setOrder(shuffle ? shuffled(list, next) : list)
    }
    setError("")
    if (el.getAttribute("src") !== file(next)) {
      el.src = file(next)
      setSong(next)
    } else if (reset) el.currentTime = 0
    try {
      await el.play()
    } catch (e) {
      if (!(e instanceof DOMException && e.name === "AbortError"))
        setError("Playback failed. Press Play to retry.")
    }
  }
  function toggle(target = song, list = queue) {
    if (target === song && !audio.current!.paused) audio.current!.pause()
    else play(target, list)
  }
  function step(direction: number, automatic = false) {
    const index = order.indexOf(song)
    if (automatic) {
      if (repeat === "one") return play(song, queue, true)
      if (!autoplay || (index === order.length - 1 && repeat !== "all")) return
    }
    play(order[(index + direction + order.length) % order.length], queue, true)
  }
  return {
    audio,
    order,
    queue,
    song,
    playing,
    volume,
    setVolume,
    muted,
    setMuted,
    repeat,
    setRepeat,
    autoplay,
    setAutoplay,
    shuffle,
    setShuffle: changeShuffle,
    error,
    play,
    toggle,
    step,
    events: {
      onPlay: () => setPlaying(true),
      onPause: () => setPlaying(false),
      onEnded: () => {
        setPlaying(false)
        step(1, true)
      },
    },
  }
}
export type Player = ReturnType<typeof usePlayer>

function Preferences({ player: p }: { player: Player }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button aria-label="Playback settings" className="utility">
          <Settings size={16} />
        </button>
      </DialogTrigger>
      <DialogContent className="music-dialog">
        <CardHeader>
          <DialogTitle>Playback Settings</DialogTitle>
        </CardHeader>
        <CardContent>
          <DialogDescription>
            These settings apply to all albums and playlists on this device.
          </DialogDescription>
          <label className="setting">
            <Switch
              checked={p.autoplay}
              onCheckedChange={(v) => {
                p.setAutoplay(v)
                if (!v) p.setRepeat("off")
              }}
            />
            Play the next song automatically
          </label>
          <fieldset>
            <legend>Repeat</legend>
            <RadioGroup
              className="repeat-options"
              aria-label="Repeat"
              value={p.repeat}
              onValueChange={(v) => {
                p.setRepeat(v)
                if (v !== "off") p.setAutoplay(true)
              }}
            >
              {[
                ["off", "Off"],
                ["all", "Queue"],
                ["one", "One song"],
              ].map(([value, label]) => (
                <label key={value}>
                  <RadioGroupItem value={value} />
                  {label}
                </label>
              ))}
            </RadioGroup>
          </fieldset>
          <div className="dialog-buttons">
            <DialogClose asChild>
              <Button>Done</Button>
            </DialogClose>
          </div>
        </CardContent>
      </DialogContent>
    </Dialog>
  )
}

export function NowPlaying({ player: p, open }: { player: Player; open: (album: Album) => void }) {
  const [elapsed, setElapsed] = useState(0)
  const { name, duration, album } = p.song
  const muted = p.muted || !p.volume
  return (
    <Card className="player" id="player">
      <CardHeader>
        <h2>Now Playing</h2>
        <Preferences player={p} />
      </CardHeader>
      <CardContent>
        <audio
          ref={p.audio}
          muted={p.muted}
          preload="metadata"
          {...p.events}
          onTimeUpdate={(e) => setElapsed(e.currentTarget.currentTime)}
          onEmptied={() => setElapsed(0)}
        />
        <div className="lcd">
          <button
            className="current-art"
            onClick={() => open(album)}
            aria-label={"Show " + album.title}
          >
            <Cover album={album} />
          </button>
          <div className="track-info" aria-live="polite">
            <strong>{name}</strong>
            <span>{album.artist}</span>
          </div>
          <div className="scrubber">
            <Progress
              aria-label="Playback progress"
              max={duration}
              value={Math.min(duration, elapsed)}
            />
            <input
              type="range"
              min="0"
              max={duration}
              step="0.1"
              value={elapsed}
              aria-label="Seek"
              aria-valuetext={time(elapsed)}
              onChange={(e) => {
                const t = e.target.valueAsNumber
                p.audio.current!.currentTime = t
                setElapsed(t)
              }}
            />
          </div>
          <div className="timer">
            <span>{time(elapsed)}</span>
            <span>{time(duration)}</span>
          </div>
        </div>
        <div className="transport">
          <button
            aria-pressed={p.shuffle}
            aria-label="Shuffle"
            className="utility"
            onClick={() => p.setShuffle(!p.shuffle)}
          >
            <Shuffle size={16} />
          </button>
          <Button
            size="icon"
            variant="secondary"
            aria-label="Previous song"
            onClick={() => p.step(-1)}
          >
            <SkipBack fill="currentColor" size={14} />
          </Button>
          <Button
            className="play"
            size="icon"
            aria-label={p.playing ? "Pause" : "Play"}
            onClick={() => p.toggle()}
          >
            {p.playing ? (
              <Pause size={18} fill="currentColor" />
            ) : (
              <Play size={18} fill="currentColor" />
            )}
          </Button>
          <Button size="icon" variant="secondary" aria-label="Next song" onClick={() => p.step(1)}>
            <SkipForward fill="currentColor" size={14} />
          </Button>
          <button
            className="utility"
            aria-pressed={p.repeat !== "off"}
            aria-label={"Repeat mode: " + p.repeat}
            title={"Repeat: " + p.repeat}
            onClick={() => {
              p.setRepeat(p.repeat === "off" ? "all" : p.repeat === "all" ? "one" : "off")
              p.setAutoplay(true)
            }}
          >
            {p.repeat === "one" ? <Repeat1 size={16} /> : <Repeat size={16} />}
          </button>
        </div>
        <div className="level">
          <button
            aria-label={muted ? "Unmute" : "Mute"}
            onClick={() => {
              if (!p.volume) p.setVolume(60)
              p.setMuted(!muted)
            }}
          >
            <VolumeX size={15} />
          </button>
          <Slider
            aria-label="Volume"
            value={[muted ? 0 : p.volume]}
            onValueChange={([v]) => {
              p.setVolume(v)
              p.setMuted(false)
            }}
          />
          <button
            aria-label="Full volume"
            onClick={() => {
              p.setMuted(false)
              p.setVolume(100)
            }}
          >
            <Volume2 size={17} />
          </button>
        </div>
        {p.error && <p role="alert">{p.error}</p>}
      </CardContent>
    </Card>
  )
}
