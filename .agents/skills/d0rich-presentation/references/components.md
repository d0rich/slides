# Components Reference

All components are imported from `@d0rich/esprit-design` and registered globally in [setup/main.ts](file:///Users/d0rich/repos/personal/motivation-pres/setup/main.ts).

---

## 1. `DCard` (Persona Paper Card)

The fundamental content container in the presentation.

```html
<DCard dense class="force-light" filter-class="sharp-shadow ss-br-2 ss-black">
  <DCardTitle class="text-lg font-bold font-serif mb-2 flex items-center">
    <DIcon icon="carbon:code" class="inline mr-1.5 text-cyan-700" /> Title
  </DCardTitle>
  <p class="text-neutral-800 text-sm leading-relaxed">
    Description text here.
  </p>
  <div class="mt-4 flex gap-2">
    <DChip class="bg-cyan-600 text-white text-xs">Badge</DChip>
  </div>
</DCard>
```

### Essential Props & Classes:
- `dense`: Crucial for presentations! Reduces internal padding so cards remain snug and don't push content off slide boundaries.
- `class="force-light"`: Enforces clean white paper card appearance regardless of OS dark mode.
- `filter-class="sharp-shadow ss-br-2 ss-black"`: Persona sharp drop shadow (bottom-right offset).

---

## 2. `DQuote` (Comic Speech Bubble)

Native Persona dialog bubble with clipped polygon geometry and talker tail.

```html
<div class="space-y-1">
  <div class="ml-4">
    <DChip class="bg-cyan-950 text-white text-xs font-mono">
      <DIcon icon="carbon:user" class="inline mr-1" /> Speaker Name
    </DChip>
  </div>
  <DQuote direction="left" class="!my-0">
    <p class="text-base font-serif text-neutral-900 leading-relaxed">
      « Statement or reflection goes here. »
    </p>
  </DQuote>
</div>
```

- `direction`: `'left'` or `'right'`.
- Ensure Markdown blockquote default styles in `styles/index.css` are overridden to `background: transparent !important` so no rectangle is drawn behind the clipped polygon.

---

## 3. `DAlert` (Persona Callout Box)

Callout box with cut-corner badge icon.

```html
<DAlert type="question" class="!my-0">
  <p class="text-sm font-semibold text-neutral-900">
    Key question or takeaway note.
  </p>
</DAlert>
```

- `type`: `'question'` (yellow question mark), `'warning'` (red sign), `'info'`, etc.

---

## 4. `DChip` (Badge / Tag)

```html
<!-- Dark speaker chip -->
<DChip class="bg-cyan-950 text-white text-xs font-mono">Label</DChip>

<!-- Light accent chip -->
<DChip class="bg-white/80 text-cyan-950 text-xs font-bold">Accent</DChip>

<!-- Status chip -->
<DChip class="bg-green-600 text-white text-xs font-bold">
  <DIcon icon="carbon:checkmark-filled" class="inline mr-1" /> Disponible
</DChip>
```

---

## 5. `DBtn` & `DWrapShape` (Action Buttons)

```html
<DWrapShape shape-class="d-chip bg-white" filter-class="sharp-shadow ss-br-2 ss-black">
  <DBtn class="text-green-900 font-bold px-6 py-2.5">
    Button Label <DIcon icon="carbon:arrow-right" class="inline ml-1" />
  </DBtn>
</DWrapShape>
```

---

## 6. `DCharacter` (Vector Silhouette)

Used for idle and action poses.

```html
<DCharacter pose="idle" color="white" class="h-full w-auto" />
```

- `pose`: `'idle'` (thoughtful hand-on-chin pose), `'action'` (dynamic reaching pose), `'profi'` (confident standing pose).
- In `d-slide`, usually controlled via frontmatter: `character: idle`, `characterPosition: right`.

---

## 7. `DStats` (Persona 5 Star Radar Chart)

The iconic Persona 5 5-point radar polygon star chart from `@d0rich/esprit-design`. Visualizes 5 skills or parameters on a geometric star grid.

```html
<DStats
  group-title="Compétences"
  :titles="['Frontend', 'Backend', 'Architecture', 'Gestion de projet', 'Communication']"
  :values="[5, 4, 4, 3, 4]"
  class="max-w-md mx-auto"
/>
```

### Props:
- `groupTitle`: Header label for the radar diagram.
- `titles`: Array of exactly 5 labels corresponding to the 5 star vertices.
- `values`: Array of 5 numeric ratings (1 to 5).

---

## 8. `DStar` (Persona Star Component)

Decorative Persona 5 angular star and rating indicator.

```html
<!-- Single decorative Persona star with black border -->
<DStar :size="32" color="#fde047" />

<!-- Animated spinning star -->
<DStar :size="48" color="#ef4444" animated />

<!-- Star rating indicator (e.g. 4 out of 5 stars) -->
<DStar :rating="4" :max="5" :size="20" color="#fde047" />
```

### Props:
- `size`: Width and height in px (number or CSS string, default `24`).
- `color`: Star fill/stroke color (default `#facc15`).
- `rating`: Optional rating number (1-5); if specified, renders a horizontal row of rating stars.
- `max`: Maximum stars in rating mode (default `5`).
- `animated`: Adds rotation or pulse animation.
- `filterClass`: Sharp shadow or drop shadow filter classes.
