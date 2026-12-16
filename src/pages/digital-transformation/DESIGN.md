# /digital-transformation/ — design rules

The earlier "annual report" design was rejected as too plain. The bar is set by
three portfolio sites the owner named (naomicreates.co.za, shelbykho.com,
tomdekoning.work): one loud idea each, carried by type and motion.

## The idea

The numbers are the show. Giant type, tilted and off the grid, with each result
counting up as its chapter arrives. The hero's "AI." is solid for "with" and an
outline for "without".

## Type

- Display: Bricolage Grotesque variable (weight, width and optical size axes).
  Heavy setting: `'wght' 800, 'wdth' 75, 'opsz' 96`.
- Body: Instrument Sans variable.
- Both self-hosted through @fontsource. No third family.
- Smallest text is 1rem (0.92rem only in the phone header and the hero role line).

## Colour

Five grounds, taken in spirit from the CV. Each section owns its ground through
`data-theme`; the page-level theme only colours the fixed header.

| Theme | Ground | Text | Grey text | Accent | Used for |
|---|---|---|---|---|---|
| green | #06281d | #f3eee2 | #9db5a9 | #ffd84a | Opening, How I lead |
| paper | #f3eee2 | #06281d | #4f6057 | #0b6b4a | PIF, Background |
| teal | #06303a | #f3eee2 | #9cbdc3 | #ff7a3d | payit |
| orange | #ff7a3d | #1b0e05 | #4a2008 | #f3eee2 | Etisalat |
| yellow | #ffd84a | #06281d | #4f4718 | #06281d | Contact |

Text contrast is at least 7.3 to 1 and grey text at least 5.4 to 1 on every
ground. On orange the accent is for picture shadows only, never text.

## Layout

- Square corners. Round shapes only for the stickers, the scale marker and the seal.
- Tilts between 2 and 4 degrees on headings, numbers and pictures, set with the
  CSS `rotate` property so animation transforms stack on top.
- One fixed header with its own ground. On a phone the chapter index is a second
  row that scrolls sideways and follows the current chapter.
- Each employer is one section: number scene, then story, under one heading.
- On a phone a number scene is as tall as its content, with the caption directly
  under the number. On a wide screen it fills the screen and holds briefly.

## Motion

- The still page is the default: final numbers as plain text, nothing held.
  This is what loads without JavaScript, with reduced motion, and in the
  prerendered HTML. Motion is added on top by `Page.tsx`.
- The opening (curtain, then hero) is CSS, started by the `.motion` class set in
  index.html. It must never wait for the script, or the page opens twice.
- Numbers count on their own when their scene arrives (once). Holds are under
  half a screen and skipped when the scene is taller than the window. They use
  `position: sticky`; GSAP pins count as content jumping (Core Web Vitals).
- Paragraphs go from grey to full colour as they are read; both states pass contrast.
- Nothing loops. The hero flips twice and rests; the seal turns only on hover.
- Scrolling is never locked.

## Do not use

- A portrait, company logos, or generated pictures of events, products or people.
- Real PIF data in any picture.
- "Open to roles", "available", "hire", "fractional", prices or packages.
- A custom cursor, gradients, 3D, video backgrounds.

## Changelog

- Annual-report layout (Newsreader, white, hairlines): rejected.
- Loud prototype, five rounds, two UX reviews, then moved here.
