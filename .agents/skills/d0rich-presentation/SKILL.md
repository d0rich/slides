---
name: d0rich-presentation
description: >-
  Guide and reference for designing Slidev presentations using the d0rich Persona design system,
  custom layouts (d-slide, d-intro, etc.), esprit-design components, and Iconify icons.
  Use when creating, editing, styling, or debugging slides, layouts, components, or icons in d0rich presentations.
---

# d0rich Presentation Design System & Slidev Guide

This skill documents how to build and style high-impact presentations in Slidev using Nikolai Dorofeev's signature **Persona 5 / d0rich.me** visual aesthetic and `@d0rich/esprit-design`.

---

## Core Visual Aesthetic

- **High-contrast Paper Cards**: White polygonal cards (`DCard`) with dense spacing, sharp black drop shadows, and high-contrast text.
- **Dynamic Colored Backgrounds**: Radial gradient movement across slide sections (`emerald` $\rightarrow$ `cyan` $\rightarrow$ `yellow` $\rightarrow$ `red` $\rightarrow$ `neutral`).
- **Signature Background Elements**: White polylines with sharp drop shadows, floating translucent Ds (`fill-white/80`), and halftone dot grids (`d-dots-overlay-white`).
- **No Overflow Clipping**: Layouts keep `overflow` unclipped so sharp shadows, drop-shadow filters, and speech bubble tails are never cut off.
- **Vector Icons**: Standardized Iconify icon integration (`<DIcon icon="..." />`) verified against the official Iconify API.

---

## Detailed References

- [Layouts Reference](./references/layouts.md): Parameters and usage for `d-slide`, `d-dark`, `d-intro`, `d-story`, and others.
- [Components Reference](./references/components.md): How to use `DCard`, `DQuote` (speech bubbles), `DAlert`, `DChip`, `DBtn`, `DCharacter`, `DStats` (Star radar), and `DStar`.
- [Icons Workflow](./references/icons.md): Searching, verifying (HTTP 200), and using Iconify icons.
- [Slide Examples](./examples/slide-examples.md): Copy-paste slide templates including dark layout with star radar charts.

---

## Quick Reference: Slide Layouts

Slidev frontmatters define the slide configuration:

```yaml
---
layout: d-slide
color: cyan          # 'emerald' | 'cyan' | 'yellow' | 'red' | 'neutral'
compactTitle: true   # Reduces title from text-5xl to text-3xl for dense slides
polyline: true       # Adds white diagonal polygonal cutaway with sharp shadow
floatingLetters: true # Adds floating white Persona 'D' letters in background
character: idle      # 'idle' | 'action' | 'profi' | 'none'
characterPosition: right # 'right' | 'left' | 'center'
dots: true           # Adds halftone dot grid
dotsColor: white     # 'white' | 'black' (defaults appropriately by slide color)
---

# Slide Title

<div class="grid grid-cols-2 gap-6 max-w-4xl mx-auto mt-6">
  <DCard dense class="force-light" filter-class="sharp-shadow ss-br-2 ss-cyan-900">
    <DCardTitle class="text-lg font-bold font-serif mb-2 flex items-center">
      <DIcon icon="carbon:code" class="inline mr-1.5 text-cyan-700" /> Title
    </DCardTitle>
    <p class="text-neutral-800 text-sm leading-relaxed">Card body text.</p>
    <div class="mt-4 flex gap-2">
      <DChip class="bg-cyan-600 text-white text-xs">Badge</DChip>
    </div>
  </DCard>
</div>
```

---

## Essential Rules & Pitfalls

1. **Compact Title Option (`compactTitle`)**:
   Always set `compactTitle: true` on slides containing 2+ cards, speech bubbles, or extensive lists. Default Slidev headings (`text-5xl`, `mb-6`) take ~120px vertically; `compactTitle: true` tightens this to `text-3xl`, `mb-3`, and `pt-6`.

2. **Never Use `overflow-hidden` on Content Containers**:
   `overflow-hidden` truncates sharp shadows (`ss-br-2`), card borders, and speech bubble tails. Slidev scales slides within its presentation viewport.

3. **Background Element Colors**:
   On colored slides (cyan, yellow, red, emerald), background polylines and floating letters must always be white or light opacities (`fill-white`, `fill-white/80`, `fill-white/70`). Dark fills look muddy on saturated backgrounds.

4. **Speech Bubbles (`DQuote`)**:
   Use native `<DQuote direction="left|right">` directly from `@d0rich/esprit-design`. Slidev markdown blockquote default backgrounds must be overridden to `transparent` so no rectangular box appears around the clipped polygon.

5. **Markdown HTML Indentation**:
   Never indent raw HTML tags with 4 or more spaces after a blank line in `slides.md`; Markdown parsers treat 4-space indentation as a code block (`<pre><code>`), causing syntax errors or missing closing tags.
