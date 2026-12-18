import { useEffect, useState } from "react"
import releases from "./releases.json"

const linerNotes = [
  "Coastline wrote these four tracks for the stretch of road between the last houses and the first ocean overlook. A soft electric piano carries the melody over a loose, skipping beat.",
  "Vector Club’s two-track debut puts bright, metallic keys up against a four-on-the-floor kick. Listen for the bass to drop back in after the break in Glass Arcade.",
  "Leah June takes a pop chorus apart and hands the vocal line to a keyboard. The result is a pair of short, bright instrumentals built around the same afternoon light.",
  "A slow trip above the tree line. Soren Vale lets the chords overlap until the last note of one phrase becomes the beginning of the next.",
  "Petal Park trades guitars for a little electric piano on this pair of spring sketches. The second track picks up the pace on the way home.",
  "These two night drives pair a steady low end with a bouncing, syncopated lead. Play them in order for the trip from the city center to the last train out.",
  "A small set for keys, bass and a brushed beat. The trio slips the chords just behind the rhythm, leaving plenty of room for the melody.",
  "Isla Sound strips the drums away and lets a handful of notes drift between the left and right channels. Headphones bring out the quiet echoes.",
  "The quickest record in the collection. Cable TV squeezes two brisk, bright riffs into a pair of bite-size instrumentals.",
]

export const albums = releases.map((release, id) => ({ ...release, id, notes: linerNotes[id] }))
export const songs = albums.flatMap((album) => album.tracks.map((song) => ({ ...song, album })))
export type Song = (typeof songs)[number]
export type Album = (typeof albums)[number]
export const onAlbum = (album: Album) => songs.filter((song) => song.album === album)
export const byId = (id: number) => songs.find((s) => s.id === id)!
export const charts = [1, 7, 5, 13, 9, 11, 15, 17, 19, 3, 14, 2, 6, 12, 16, 20, 10, 8, 18, 4].map(
  byId,
)
export const genres = Array.from(new Set(albums.map((a) => a.genre)))
export const time = (seconds: number) =>
  Math.floor(seconds / 60) + ":" + String(Math.floor(seconds % 60)).padStart(2, "0")
export type Playlist = { id: string; name: string; tracks: number[] }
export const mixes: Playlist[] = [
  { id: "road", name: "Coastal Drive", tracks: [1, 7, 11, 2, 19, 8] },
  { id: "study", name: "Quiet Hours", tracks: [9, 17, 3, 10, 18] },
  { id: "city", name: "Late Night", tracks: [13, 5, 15, 6, 14] },
]
export function useStored<T>(key: string, initial: T) {
  const storageKey = "aqua.music." + key
  const [value, setValue] = useState<T>(() => {
    try {
      return JSON.parse(localStorage.getItem(storageKey) ?? "null") ?? initial
    } catch {
      return initial
    }
  })
  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(value))
    } catch {
      /* Private windows can still keep changes for this session. */
    }
  }, [value, storageKey])
  return [value, setValue] as const
}
