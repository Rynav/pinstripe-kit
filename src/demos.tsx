import { useState } from "react"
import { AlignCenter, AlignLeft, AlignRight, Info, Volume1, Volume2 } from "lucide-react"
import { Button } from "@/components/ui/pinstripe-button"
import { Card, CardHeader, CardContent } from "@/components/ui/pinstripe-card"
import { Checkbox } from "@/components/ui/pinstripe-checkbox"
import {
  Dialog,
  DialogTrigger,
  DialogClose,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/pinstripe-dialog"
import { Input } from "@/components/ui/pinstripe-input"
import { NewsBar } from "@/components/ui/pinstripe-news-bar"
import { Progress } from "@/components/ui/pinstripe-progress"
import { RadioGroup, RadioGroupItem } from "@/components/ui/pinstripe-radio-group"
import { SearchField } from "@/components/ui/pinstripe-search-field"
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/pinstripe-select"
import { SiteNav } from "@/components/ui/pinstripe-site-nav"
import { Slider } from "@/components/ui/pinstripe-slider"
import { Switch } from "@/components/ui/pinstripe-switch"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/pinstripe-tabs"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/pinstripe-toggle-group"

export function Buttons() {
  const [pressed, setPressed] = useState("")
  return (
    <div className="grid grid-cols-2 gap-3.5 [&_button]:px-3 [&_button]:min-w-24">
      <Button onClick={() => setPressed("Default")}>Default</Button>
      <Button variant="secondary" onClick={() => setPressed("Secondary")}>
        Secondary
      </Button>
      <Button variant="graphite" onClick={() => setPressed("Graphite")}>
        Graphite
      </Button>
      <Button variant="secondary" disabled>
        Disabled
      </Button>
      <Dialog
        open={!!pressed}
        onOpenChange={(open) => {
          if (!open) setPressed("")
        }}
      >
        <DialogContent>
          <CardHeader>
            <DialogTitle>Button preview</DialogTitle>
          </CardHeader>
          <CardContent className="text-center">
            <DialogDescription>You clicked the {pressed} button.</DialogDescription>
            <DialogClose asChild>
              <Button className="mt-4">OK</Button>
            </DialogClose>
          </CardContent>
        </DialogContent>
      </Dialog>
    </div>
  )
}

export function Checkboxes() {
  return (
    <div className="grid grid-cols-2 gap-4 w-full">
      <label className="flex items-center gap-2">
        <Checkbox defaultChecked /> Checked
      </label>
      <label className="flex items-center gap-2">
        <Checkbox /> Unchecked
      </label>
    </div>
  )
}

export function Radios() {
  return (
    <RadioGroup className="grid grid-cols-2 gap-4 w-full" aria-label="Options" defaultValue="one">
      <label className="flex items-center gap-2">
        <RadioGroupItem value="one" /> Option 1
      </label>
      <label className="flex items-center gap-2">
        <RadioGroupItem value="two" /> Option 2
      </label>
    </RadioGroup>
  )
}

export function Switches() {
  return (
    <div className="grid grid-cols-2 gap-4 w-full">
      <label className="flex items-center gap-2">
        <Switch defaultChecked /> Sound
      </label>
      <label className="flex items-center gap-2">
        <Switch /> Alerts
      </label>
    </div>
  )
}

export function Menu() {
  return (
    <Select defaultValue="aqua">
      <SelectTrigger aria-label="Appearance" className="w-full">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="aqua">Aqua Blue</SelectItem>
        <SelectItem value="graphite">Graphite</SelectItem>
        <SelectItem value="silver">Silver</SelectItem>
      </SelectContent>
    </Select>
  )
}

export function Range() {
  return (
    <div className="w-full flex items-center gap-3 mb-2 text-neutral-600 [&_svg]:shrink-0 [&_svg]:fill-current">
      <Volume1 size={19} aria-hidden />
      <Slider aria-label="Volume" defaultValue={[40]} />
      <Volume2 size={19} aria-hidden />
    </div>
  )
}

export function Loading() {
  return <Progress value={68} aria-label="Download" />
}

export function Fields() {
  return <Input aria-label="Name" placeholder="Enter your name" />
}

export function SearchDemo() {
  return <SearchField aria-label="Search field preview" placeholder="Search" />
}

export function TabDemo() {
  return (
    <Tabs defaultValue="general" className="w-full text-center">
      <TabsList className="relative z-1" aria-label="Preferences">
        <TabsTrigger value="general">General</TabsTrigger>
        <TabsTrigger value="sound">Sound</TabsTrigger>
        <TabsTrigger value="display">Display</TabsTrigger>
      </TabsList>
      <TabsContent
        className="-mt-3 rounded-md border border-neutral-300 bg-[image:var(--psk-stripes)] pt-7 pb-4 justify-items-center"
        value="general"
      >
        <label className="flex items-center gap-2">
          <Checkbox defaultChecked /> Show items on desktop
        </label>
      </TabsContent>
      <TabsContent
        className="-mt-3 rounded-md border border-neutral-300 bg-[image:var(--psk-stripes)] pt-7 pb-4 justify-items-center"
        value="sound"
      >
        <label className="flex items-center gap-2">
          <Switch defaultChecked /> Play sound effects
        </label>
      </TabsContent>
      <TabsContent
        className="-mt-3 rounded-md border border-neutral-300 bg-[image:var(--psk-stripes)] pt-7 pb-4 justify-items-center"
        value="display"
      >
        <label className="flex items-center gap-2">
          <Checkbox /> Reduce transparency
        </label>
      </TabsContent>
    </Tabs>
  )
}

export function Segments() {
  return (
    <ToggleGroup type="single" aria-label="Alignment" defaultValue="left">
      <ToggleGroupItem aria-label="Left" value="left">
        <AlignLeft size={16} />
      </ToggleGroupItem>
      <ToggleGroupItem aria-label="Center" value="center">
        <AlignCenter size={16} />
      </ToggleGroupItem>
      <ToggleGroupItem aria-label="Right" value="right">
        <AlignRight size={16} />
      </ToggleGroupItem>
    </ToggleGroup>
  )
}

export function DialogDemo() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Open Dialog</Button>
      </DialogTrigger>
      <DialogContent>
        <CardHeader>
          <DialogTitle>About Pinstripe Kit</DialogTitle>
        </CardHeader>
        <CardContent className="flex items-center gap-4">
          <Info className="size-12 shrink-0 fill-blue-500 text-white" aria-hidden />
          <DialogDescription>
            Pinstripe Kit brings the glossy controls of Mac OS X to React. This dialog supports
            keyboard navigation and closes with Escape.
          </DialogDescription>
        </CardContent>
        <div className="flex justify-end px-4 pb-4">
          <DialogClose asChild>
            <Button>OK</Button>
          </DialogClose>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export function Panel() {
  return (
    <Card className="w-full">
      <CardHeader>System Information</CardHeader>
      <CardContent>Mac OS X · Version 10.3</CardContent>
    </Card>
  )
}

export function Navigation() {
  return (
    <SiteNav aria-label="Sample navigation" className="w-full">
      <a href="#overview">Home</a>
      <a href="#components" aria-current="page">
        UI
      </a>
      <a href="#examples">Demos</a>
    </SiteNav>
  )
}

export function Headlines() {
  return (
    <NewsBar
      className="[&_strong]:min-w-16 [&_a]:px-2"
      items={[
        { title: "See examples", href: "#examples" },
        { title: "Read the docs", href: "#documentation" },
      ]}
    />
  )
}
