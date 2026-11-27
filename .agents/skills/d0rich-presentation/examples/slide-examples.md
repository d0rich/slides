# Slide Examples & Patterns

## Pattern 1: Multi-Card Grid with Compact Title

Ideal for contrasting challenges, pillars, or technical competencies:

```markdown
---
layout: d-slide
color: cyan
polyline: true
floatingLetters: true
compactTitle: true
---

# Titre de la Section

<div class="grid grid-cols-3 gap-6 max-w-5xl mx-auto items-start mt-6">
  <DCard dense class="force-light" filter-class="sharp-shadow ss-br-2 ss-cyan-900">
    <DCardTitle class="text-lg font-bold font-serif mb-2 flex items-center">
      <DIcon icon="carbon:code" class="inline mr-1.5 text-cyan-700" /> Pilier 1
    </DCardTitle>
    <p class="text-neutral-800 text-sm leading-relaxed">
      Description du premier pilier technique.
    </p>
    <div class="mt-4 flex gap-2">
      <DChip class="bg-cyan-600 text-white text-xs"><DIcon icon="carbon:terminal" class="inline mr-1" /> Dev</DChip>
    </div>
  </DCard>

  <DCard dense class="force-light" filter-class="sharp-shadow ss-br-2 ss-cyan-900">
    <DCardTitle class="text-lg font-bold font-serif mb-2 flex items-center">
      <DIcon icon="carbon:certificate" class="inline mr-1.5 text-cyan-700" /> Pilier 2
    </DCardTitle>
    <p class="text-neutral-800 text-sm leading-relaxed">
      Description du deuxième pilier organisationnel.
    </p>
    <div class="mt-4 flex gap-2">
      <DChip class="bg-cyan-700 text-white text-xs"><DIcon icon="carbon:checkmark-filled" class="inline mr-1" /> Qualité</DChip>
    </div>
  </DCard>

  <DCard dense class="force-light" filter-class="sharp-shadow ss-br-2 ss-cyan-900">
    <DCardTitle class="text-lg font-bold font-serif mb-2 flex items-center">
      <DIcon icon="carbon:rocket" class="inline mr-1.5 text-emerald-700" /> Pilier 3
    </DCardTitle>
    <p class="text-neutral-800 text-sm leading-relaxed">
      Description de l'ambition et des perspectives.
    </p>
    <div class="mt-4 flex gap-2">
      <DChip class="bg-emerald-600 text-white text-xs"><DIcon icon="carbon:growth" class="inline mr-1" /> Vision</DChip>
    </div>
  </DCard>
</div>
```

---

## Pattern 2: Speech Bubble & Alert Callout (The Reflection Slide)

Ideal for personal statements, philosophies, or turning points:

```markdown
---
layout: d-slide
color: cyan
dots: true
dotsOpacity: opacity-20
compactTitle: true
---

# Le moment de réflexion

<div class="max-w-2xl mx-auto space-y-4 mt-2">
  <div class="space-y-1">
    <div class="ml-4">
      <DChip class="bg-cyan-950 text-white text-xs font-mono">
        <DIcon icon="carbon:user" class="inline mr-1" /> Nikolai Dorofeev
      </DChip>
    </div>
    <DQuote direction="left" class="!my-0">
      <p class="text-base font-serif text-neutral-900 leading-relaxed">
        « Aller au-delà de la pure exécution : comprendre les besoins réels des utilisateurs et peser dans les décisions. »
      </p>
    </DQuote>
  </div>

  <DAlert type="question" class="!my-0">
    <p class="text-sm font-semibold text-neutral-900">
      Développer des compétences complémentaires et pérennes indispensables à l'ère de l'IA.
    </p>
  </DAlert>

  <div class="flex justify-center gap-3 pt-1">
    <DChip class="bg-cyan-950 text-cyan-200 text-xs px-3 py-1 font-mono"><DIcon icon="carbon:badge" class="inline mr-1" /> Double compétence</DChip>
    <DChip class="bg-white/80 text-cyan-950 text-xs px-3 py-1 font-bold"><DIcon icon="carbon:compass" class="inline mr-1" /> Vision globale</DChip>
  </div>
</div>
```

---

## Pattern 3: Persona Conclusion / Contact Slide

```markdown
---
layout: d-slide
color: red
character: idle
characterPosition: right
dots: true
dotsOpacity: opacity-20
compactTitle: true
---

<div class="max-w-xl flex flex-col">
  <h1 class="text-left !text-3xl !mb-2 max-w-md">Merci pour votre attention</h1>

  <div class="space-y-1 !my-1">
    <div class="ml-4">
      <DChip class="bg-red-950 text-white text-xs font-mono"><DIcon icon="carbon:user" class="inline mr-1" /> Nikolai Dorofeev</DChip>
    </div>
    <DQuote direction="left" class="!my-0">
      <p class="text-xs font-serif text-neutral-900 leading-snug">
        « Mettre mon énergie, mon sérieux et mes compétences au service de projets ambitieux. »
      </p>
    </DQuote>
  </div>

  <DCard dense class="force-light mt-2" filter-class="sharp-shadow ss-br-2 ss-black">
    <div class="flex flex-col gap-1.5">
      <div class="flex items-center justify-between border-b pb-1">
        <div>
          <h3 class="text-base font-bold font-serif text-neutral-900">Échanges & Questions</h3>
          <p class="text-xs text-neutral-600">Master MIAGE · Université Grenoble Alpes</p>
        </div>
        <DChip class="bg-green-600 text-white text-xs font-bold">
          <DIcon icon="carbon:checkmark-filled" class="inline mr-1" /> Disponible
        </DChip>
      </div>
      <div class="flex flex-wrap gap-2 items-center pt-1">
        <a href="mailto:contact@d0rich.me" target="_blank" class="no-underline">
          <DChip class="bg-neutral-900 text-white text-xs font-mono px-3 py-1 hover:bg-neutral-800 transition">
            <DIcon icon="carbon:email" class="inline mr-1" /> contact@d0rich.me
          </DChip>
        </a>
        <a href="https://d0rich.me" target="_blank" class="no-underline">
          <DChip class="bg-amber-500 text-neutral-950 font-mono text-xs font-bold px-3 py-1 hover:bg-amber-400 transition">
            <DIcon icon="carbon:earth" class="inline mr-1" /> d0rich.me
          </DChip>
        </a>
        <DChip class="bg-neutral-100 text-neutral-800 text-xs">
          <DIcon icon="carbon:location" class="inline mr-1" /> Grenoble, France
        </DChip>
      </div>
    </div>
  </DCard>
</div>
```

---

## Pattern 4: Persona Dark Slide with Star Radar Chart (`DStats` & `DStar`)

Ideal for profile statistics, parameter radars, or technical skills evaluation:

```markdown
---
layout: d-dark
compactTitle: true
character: action
characterPosition: right
polyline: true
dots: true
---

# Profil & Compétences

<div class="grid grid-cols-2 gap-8 max-w-4xl mx-auto items-center mt-4">
  <DCard dense class="force-light" filter-class="sharp-shadow ss-br-2 ss-black">
    <DCardTitle class="text-lg font-bold font-serif mb-2 flex items-center justify-between">
      <span>Paramètres Clés</span>
      <DStar :size="24" color="#fde047" />
    </DCardTitle>
    <div class="space-y-3 text-sm text-neutral-800">
      <div class="flex justify-between items-center">
        <span>Génie Logiciel</span>
        <DStar :rating="5" :size="16" color="#ca8a04" />
      </div>
      <div class="flex justify-between items-center">
        <span>Architecture Web</span>
        <DStar :rating="5" :size="16" color="#ca8a04" />
      </div>
      <div class="flex justify-between items-center">
        <span>Gestion & Cadrage</span>
        <DStar :rating="4" :size="16" color="#ca8a04" />
      </div>
    </div>
  </DCard>

  <div class="flex justify-center">
    <DStats
      group-title="Évaluation Persona"
      :titles="['Dev Web', 'Architecture', 'Systèmes', 'Management', 'Communication']"
      :values="[5, 5, 4, 3, 4]"
      class="max-w-xs scale-90"
    />
  </div>
</div>
```
