# Pinstripe Kit

Build a reusable shadcn/ui collection and a working catalog inspired by Apple.com in 2002–2004.

## References

- [Web Design Museum, Apple in 2004](https://www.webdesignmuseum.org/gallery/apple-in-2004) documents a tab strip, a dominant product feature on white, a row of secondary features, and a compact footer.
- [2003 homepage capture, slide 6](https://merage.uci.edu/_files/documents/beall-center/nvc/Workshop%203%20How%20to%20Transform%20an%20Idea%20into%20a%20Business%20Model.pdf#page=6) shows silver tabs, secondary links and a news strip.
- [Apple Gazette's 1996–2006 archive](https://www.applegazette.com/news/1996-2006-ten-years-of-applecom-wscreenshots/) describes the blue mark and Aqua headlines of 2002.
- The [February 2003 Wayback snapshot](https://web.archive.org/web/20030207151333/http://www.apple.com/) shows a 725px centered navigation area, 32px primary tabs and a 20px second row. Adapt the proportions to a flexible modern viewport.

## Implementation order

1. Set up Vite, React, TypeScript, Tailwind and shadcn aliases. Keep source components separate from the catalog.
2. Build the Aqua theme around silver bevels, glossy blue selections, recessed fields, fine pinstripes, compact type and visible keyboard focus.
3. Implement interactive controls, navigation, panels, feedback and dialogs with shadcn composition and Radix behavior. Package source and styles in an installable shadcn registry.
4. Compose a responsive showcase with a product feature, working search, live examples, source snippets and installation instructions.
5. Check the registry, production build, keyboard controls, responsive layout and browser screenshots. Document how to use the collection.
