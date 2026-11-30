# Design System: Warm Paper

## North star

Calm, editorial and product-led, in the spirit of premium hi-fi brands: one neutral
background, one ink colour, big serif display type next to small, quiet UI text.
Imagery (the portrait, project screenshots) sits on flat stone-coloured panels like
product photography. Colour comes from the content, not the chrome.

## Colour

| Token | Light | Dark | Usage |
|---|---|---|---|
| `--bg` | `#f4f2ec` | `#121211` | Page background (warm paper) |
| `--surface` | `#e9e5db` | `#1c1b19` | Image panels, contact band |
| `--surface-hi` | `#f1eee6` | `#262421` | Soft "studio light" inside panels |
| `--surface-2` | `#dfdacd` | `#2a2825` | Placeholders |
| `--ink` | `#161514` | `#ede9e1` | Text, primary buttons |
| `--ink-2` | `#3b3934` | `#c8c3b8` | Body copy |
| `--muted` | `#6c6860` | `#8f8a80` | Labels, captions, tags |
| `--rule` / `--rule-strong` | `#d6d1c5` / `#b9b3a5` | `#2f2d29` / `#4a4740` | Hairlines, outlines |
| `--accent` | `#b5441a` | `#e27a4a` | Rust. Status dots and link hover only (~1% of the page) |

Theme follows the system setting until the visitor toggles it.

## Typography

- **Instrument Serif** (`--font-display`): name, section headings, project titles,
  capabilities list. Weight 400, tight tracking (-0.015 to -0.025em). Italic for the surname.
- **Inter Tight** (`--font-body`): everything else. Body 17px / 1.55.
- **Labels**: 13px, 500, uppercase, 0.08em tracking, `--muted`. Section labels carry an index (`01`).

Scale: hero name `clamp(64px, 21vw, 184px)` → `clamp(120px, 12.4vw, 188px)` on desktop,
section headings `clamp(38px, 5.2vw, 72px)`, contact heading `clamp(52px, 9vw, 140px)`.

## Layout

- Container 1320px, gutter `clamp(16px, 4vw, 56px)`, 12-column grid from 768px, 24px column gap.
- Sections are separated by generous space (`clamp(96px, 12vw, 176px)`) and a 1px rule
  above each section head (label in columns 1–4, heading in 5–12).
- Hero: name columns 1–8, portrait 9–12 in a fixed 4:5 panel with caption; tablet puts the
  portrait in 7–12 beside the intro; mobile stacks name → portrait → intro.
- Projects alternate media/text sides on desktop (media 7 columns), stack below 1024px.
- Capabilities are a spec sheet: hairline rows, area label left, serif list right.

## Components

- **Buttons**: pills (999px radius), 48px high, label left, arrow right, arrow nudges 3px on hover.
  Primary = ink fill; secondary = 1px outline.
- **Nav**: floating bar, 14px radius, translucent `--bg` with blur, contact pill on the right.
- **Panels**: 10px radius, flat `--surface`, no borders. Screens inside get 6px radius and one soft shadow.
- Motion: 0.9s fade/rise on scroll, `cubic-bezier(.2,.7,.2,1)`; disabled for reduced motion.

## Don'ts

No gradients as decoration, no glows, no neon/emerald, no fake browser chrome or code
snippets, no percentage skill bars.
