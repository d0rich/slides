# Layouts Reference

## 1. `d-slide` (Master Configurable Layout)

The primary layout used for presentation slides. It handles backgrounds, decorative animations, silhouettes, and typography scaling.

### Frontmatter Parameters

| Property | Type | Default | Description |
|---|---|---|---|
| `color` | `'emerald' \| 'cyan' \| 'yellow' \| 'red' \| 'neutral'` | `'cyan'` | Base radial background gradient and text contrast scheme |
| `compactTitle` | `boolean` | `false` | Sets heading to `text-3xl` with `mb-3` and top padding `pt-6` (recommended for content-heavy slides) |
| `titleCompact` | `boolean` | `false` | Alias for `compactTitle` |
| `titleSize` | `'default' \| 'compact' \| 'sm' \| 'xs'` | `'default'` | Fine-grained heading scale (`'xs'` = `text-2xl`, `pt-4`) |
| `polyline` | `boolean` | `false` | Enables angular polygon background cut with sharp shadow |
| `polylinePreset`| `'sections' \| 'skills' \| 'custom'` | `'sections'` | Polygon vertex geometry |
| `polylineColor` | `string` | auto | Polygon fill color (defaults to `'bg-neutral-300'` (light gray) on red bg for clean contrast against red and white letters, `'bg-neutral-700'` on neutral, `'bg-white'` on other backgrounds) |
| `floatingLetters`| `boolean` | `false` | Renders floating white Persona 'D' letters with varied opacities |
| `character` | `'idle' \| 'action' \| 'profi' \| 'none'` | `'none'` | Vector silhouette pose |
| `characterPosition`| `'right' \| 'left' \| 'center'` | `'right'` | Character placement |
| `characterColor` | `string` | `'white'` | Silhouette color (default white) |
| `spinner` | `boolean` | `false` | Spinning polygon star accent |
| `spinnerPosition`| `'left' \| 'right'` | `'left'` | Position of spinner |
| `hypnosis` | `boolean` | `false` | Triple hypnosis spiral accents |
| `dots` | `boolean` | `false` | Halftone dot pattern overlay |
| `dotsColor` | `'white' \| 'black'` | auto | Defaults to `'black'` on yellow, `'white'` on dark/saturated colors |
| `dotsOpacity` | `string` | `'opacity-15'` | Tailwind opacity class for dots overlay |
| `class` | `string` | `''` | Extra classes applied to content container |

---

## 2. `d-intro` (Title / Cover Slide Layout)

A split layout designed for the first slide:
- **Left Side (34%)**: High-contrast black-and-white polygonal banner with centered avatar (`<DAvatar>`) and sharp shadow. Flush against the top, left, and bottom edges (`!p-0`).
- **Right Side (66%)**: Slide title, metadata chips, description, and primary call-to-action buttons (`<DBtn>`).

```yaml
---
layout: d-intro
---

# Presentation Title

<div class="flex items-center gap-2 mb-4">
  <DChip class="bg-black/60 text-white font-mono text-xs"><DIcon icon="carbon:user" class="inline mr-1" />Speaker Name</DChip>
  <DChip class="bg-green-300 text-green-950 font-mono text-xs"><DIcon icon="carbon:education" class="inline mr-1" />Program</DChip>
</div>

Summary description paragraph here.

<div class="flex gap-6 mt-8">
  <DWrapShape shape-class="d-chip bg-white" filter-class="sharp-shadow ss-br-2 ss-black">
    <DBtn class="text-green-900 font-bold px-6 py-2.5">
      Start Presentation <DIcon icon="carbon:arrow-right" class="inline ml-1" />
    </DBtn>
  </DWrapShape>
</div>
```

---

## 3. `d-dark` (Dedicated Persona Dark Layout)

A high-contrast dark layout built on the deep neutral theme (`radial-gradient(#262626, #0a0a0a)`):
- Inherits all `d-slide` parameters (`compactTitle`, `polyline`, `floatingLetters`, `character`, `dots`, `spinner`, `hypnosis`).
- Uses white halftone dots (`dotsColor: white`), crisp white text, and maximum contrast for paper cards and radar charts.

```yaml
---
layout: d-dark
compactTitle: true
character: action
polyline: true
---

# Dark Slide Title

<div class="grid grid-cols-2 gap-6 max-w-4xl mx-auto mt-6">
  <DCard dense class="force-light" filter-class="sharp-shadow ss-br-2 ss-black">
    <DCardTitle class="text-lg font-bold font-serif mb-2">Dark Slide Card</DCardTitle>
    <p class="text-neutral-800 text-sm">Crisp white card on deep dark background.</p>
  </DCard>
</div>
```

---

## 4. Narrative Color Arcs

To maintain visual harmony across a multi-slide deck, group slides into themed color chapters rather than jumping between random colors:

- **Arc 1: Emerald** (`#10b981` $\rightarrow$ `#065f46`) — Introduction, identity, academic foundation
- **Arc 2: Cyan** (`#22d3ee` $\rightarrow$ `#0e7490`) — Engineering experience, reflection, problem exploration
- **Arc 3: Yellow** (`#fde047` $\rightarrow$ `#ca8a04`) — Motivation, bridging academia and industry, deep dive
- **Arc 4: Red** (`#ef4444` $\rightarrow$ `#991b1b`) — Strategic roadmap, conclusion, call-to-action, Q&A

---

## 5. Slide Numbering (`slide-bottom.vue`)

A Persona-style number chip (`06 / 16`, black skewed box with white sharp shadow) is rendered on every slide by the root `slide-bottom.vue` layer, so it also appears in exports. Cover slides (`layout: d-intro`) never show it.

Deck-wide options (headmatter of the first slide):

| Property | Type | Default | Description |
|---|---|---|---|
| `slideNumbers` | `boolean` | `true` | Turn numbering on/off for the whole deck |
| `slideNumbersTotal` | `boolean` | `true` | Show `07 / 16` instead of `07` |
| `slideNumbersPosition` | `'right' \| 'left'` | `'right'` | Corner placement |

Per-slide option: `slideNumber: false` hides the number on that slide.
