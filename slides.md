---
theme: seriph
title: Esprit Design in Slidev
info: |
  Presenting esprit-design components & d0rich.me layouts in Slidev.
transition: slide-left
layout: d-intro
colorSchema: light
---

# Nikolai Dorofeev
<div class="flex items-center gap-2 mb-4">
  <DChip class="bg-black/60 text-white font-mono text-xs">d0rich</DChip>
  <DChip class="bg-green-300 text-green-950 font-mono text-xs">Digital Artisan</DChip>
  <DChip class="bg-white/20 text-white font-mono text-xs">Grenoble, France</DChip>
</div>

Welcome to the presentation showcasing **@d0rich/esprit-design** and **d0rich.me** layouts directly inside Slidev.

<div class="flex gap-6 mt-6">
  <DWrapShape shape-class="d-chip bg-white" filter-class="sharp-shadow ss-br-2 ss-black">
    <DBtn class="text-green-900 font-bold px-5 py-2.5">
      Get Started
    </DBtn>
  </DWrapShape>
  <DWrapShape shape-class="d-chip bg-green-950" filter-class="sharp-shadow ss-br-2 ss-black">
    <DBtn class="text-white font-bold px-5 py-2.5">
      Explore Layouts
    </DBtn>
  </DWrapShape>
</div>

---
layout: d-essence
---

# Essence & Architecture

<div class="grid grid-cols-2 gap-8 max-w-4xl mx-auto items-start mt-6">
  <DCard class="force-light" filter-class="sharp-shadow ss-br-2 ss-cyan-900">
    <DCardTitle class="text-2xl font-bold font-serif mb-2">
      Expressive Geometry
    </DCardTitle>
    <p class="text-neutral-800 leading-relaxed">
      Polygonal styling inspired by Persona 5 with dynamic clip paths and sharp offset shadows.
    </p>
    <div class="mt-6 flex gap-2">
      <DChip class="bg-cyan-600 text-white text-xs">Tailwind / UnoCSS</DChip>
      <DChip class="bg-cyan-100 text-cyan-900 text-xs">Vue 3</DChip>
    </div>
  </DCard>

  <DCard class="force-light" filter-class="sharp-shadow ss-br-2 ss-cyan-900">
    <DCardTitle class="text-2xl font-bold font-serif mb-2">
      Interactive Animations
    </DCardTitle>
    <p class="text-neutral-800 leading-relaxed">
      Smooth GSAP transitions, hypnotic rotating geometries, and floating letters.
    </p>
    <div class="mt-6 flex gap-2">
      <DChip class="bg-emerald-600 text-white text-xs">GSAP 3</DChip>
      <DChip class="bg-emerald-100 text-emerald-900 text-xs">VueUse</DChip>
    </div>
  </DCard>
</div>

---
layout: d-story
---

# Story & Evolution

<div class="grid grid-cols-2 gap-8 max-w-4xl mx-auto items-start mt-6">
  <DCard class="force-light" filter-class="sharp-shadow ss-br-2 ss-yellow-900">
    <DCardTitle class="text-2xl font-bold font-serif mb-2">
      Design Evolution
    </DCardTitle>
    <p class="leading-relaxed">
      From custom UI components to a full design system with seamless X-Ray character silhouettes.
    </p>
    <div class="mt-6 flex gap-2">
      <DChip class="bg-yellow-500 text-yellow-950 text-xs">Milestone</DChip>
      <DChip class="bg-amber-100 text-amber-900 text-xs">v1.0.0</DChip>
    </div>
  </DCard>

  <DCard class="force-light" filter-class="sharp-shadow ss-br-2 ss-yellow-900">
    <DCardTitle class="text-2xl font-bold font-serif mb-2">
      Slidev Integration
    </DCardTitle>
    <p class="leading-relaxed">
      Bringing reactive layouts, polygon lines, and interactive typography into developer slides.
    </p>
    <div class="mt-6 flex gap-2">
      <DChip class="bg-amber-600 text-white text-xs">Slidev</DChip>
      <DChip class="bg-amber-100 text-amber-900 text-xs">Vue 3</DChip>
    </div>
  </DCard>
</div>

<div class="mt-8 flex justify-center gap-6">
  <DWrapShape shape-class="bg-neutral-950" filter-class="sharp-shadow ss-br-2 ss-black">
    <DBtn class="text-yellow-300 font-bold px-6 py-2.5">
      Read Full Story
    </DBtn>
  </DWrapShape>
  <DWrapShape shape-class="bg-amber-600" filter-class="sharp-shadow ss-br-2 ss-black">
    <DBtn class="text-white font-bold px-6 py-2.5">
      Changelog
    </DBtn>
  </DWrapShape>
</div>

---
layout: d-content
---

# Content & Interactive Lists

<div class="grid grid-cols-2 gap-8 max-w-4xl mx-auto mt-6">
  <DWrapShape shape-class="bg-neutral-900" filter-class="sharp-shadow ss-br-2 ss-black" class="p-6">
    <h3 class="text-xl font-bold font-serif text-cyan-400 mb-4">DActionsList</h3>
    <DActionsList
      :actions="[
        { title: 'Nuxt Design System' },
        { title: 'Esprit Design Core' },
        { title: 'd0rich.me Portal' }
      ]"
    />
  </DWrapShape>

  <DWrapShape shape-class="bg-neutral-900" filter-class="sharp-shadow ss-br-2 ss-black" class="p-6 overflow-visible">
    <h3 class="text-xl font-bold font-serif text-red-400 mb-4">DActionsFan</h3>
    <DActionsFan
      :actions="[
        { title: 'Frontend Craft' },
        { title: 'Styling & Polygons' },
        { title: 'Interactive Web' }
      ]"
    />
  </DWrapShape>
</div>

---
layout: d-action
---

# Action & Persona Style

<div class="flex items-center justify-around max-w-5xl mx-auto mt-6">
  <div class="w-64 h-64 flex flex-col items-center justify-center">
    <DCharacter pose="action" color="cyan" class="w-56 h-56 sharp-shadow ss-br-3 ss-black" />
    <span class="text-xs font-mono text-cyan-200 mt-2">Action Shape</span>
  </div>

  <div class="w-80 flex flex-col items-center text-center">
    <p class="text-xl font-serif font-bold text-white mb-6">
      Unleash the full visual personality of your presentations!
    </p>
    <DBigBangButton
      text="ALL-OUT ATTACK"
      class="text-2xl text-yellow-300 tracking-wider font-black py-3 px-6 bg-black border-2 border-yellow-300 sharp-shadow ss-br-2 ss-black"
    />
  </div>

  <div class="w-64 h-64 flex flex-col items-center justify-center">
    <DCharacter pose="idle" color="yellow" class="w-56 h-56 sharp-shadow ss-br-3 ss-black" />
    <span class="text-xs font-mono text-yellow-200 mt-2">Idle Shape</span>
  </div>
</div>

---
layout: d-default
---

# Pentagon Radar Stats & Navigation

<div class="grid grid-cols-2 gap-8 max-w-4xl mx-auto items-center mt-4">
<div class="flex flex-col items-center">
<h3 class="text-xl font-bold text-cyan-400 mb-4 font-serif">Skill Radar (DStats)</h3>
<DStats
  class="w-72 h-72 text-cyan-400"
  group-title="Specialist"
  :titles="['Design', 'Vue/Nuxt', 'Backend', 'DevOps', 'Animation']"
  :values="[5, 5, 4, 3, 5]"
/>
</div>
<div class="flex flex-col gap-6">
<div class="bg-neutral-800 p-4 rounded border border-neutral-700">
<h3 class="text-xl font-bold text-amber-400 mb-2 font-serif">DWrapFocusHighlight</h3>
<DWrapFocusHighlight variant="cyan" class="p-2">
<p class="text-neutral-200">
Focus highlight container providing expressive glow feedback on interactive states.
</p>
</DWrapFocusHighlight>
</div>
<div class="bg-neutral-800 p-4 rounded border border-neutral-700 flex flex-col items-center">
<h3 class="text-xl font-bold text-green-400 mb-2 font-serif">DPagination</h3>
<DPagination :total-pages="5" :current-page="3" />
</div>
</div>
</div>
