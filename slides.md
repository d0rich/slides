---
theme: seriph
title: Au-delà de la technique
info: |
  Nikolai Dorofeev · De la Sibérie à Grenoble · Master MIAGE & Alternance Hurence
transition: slide-left
slideNumbers: true
slideNumbersTotal: true
slideNumbersPosition: right
layout: d-intro
colorSchema: light
---

# Au-delà de la technique

<div class="flex items-center gap-2 mb-4">
  <DChip class="bg-black/60 text-white font-mono text-xs"><DIcon icon="carbon:user" class="inline mr-1" />Nikolai Dorofeev</DChip>
  <DChip class="bg-green-300 text-green-950 font-mono text-xs"><DIcon icon="carbon:education" class="inline mr-1" />Master MIAGE UGA</DChip>
  <DChip class="bg-white/20 text-white font-mono text-xs"><DIcon icon="carbon:badge" class="inline mr-1" />Alternant Hurence</DChip>
  <DChip class="bg-white/20 text-white font-mono text-xs"><DIcon icon="carbon:location" class="inline mr-1" />Grenoble</DChip>
</div>

De l’artisanat du code vers la vision d’ensemble, le management et la résolution de vrais problèmes humains.

<div class="flex gap-6 mt-8">
  <DWrapShape shape-class="d-chip bg-white" filter-class="sharp-shadow ss-br-2 ss-black">
    <DBtn class="text-green-900 font-bold px-6 py-2.5" @click="$nav.next()">
      Découvrir mon histoire <DIcon icon="carbon:arrow-right" class="inline ml-1" />
    </DBtn>
  </DWrapShape>
  <DWrapShape shape-class="d-chip bg-green-950" filter-class="sharp-shadow ss-br-2 ss-black">
    <DBtn href="https://d0rich.me" target="_blank" class="text-white font-bold px-6 py-2.5">
      <DIcon icon="carbon:earth" class="inline mr-1" /> d0rich.me
    </DBtn>
  </DWrapShape>
</div>
---
layout: d-slide
color: emerald
hypnosis: true
character: idle
characterPosition: right
compactTitle: true
---

# Tout semblait aller bien

<div class="grid grid-cols-3 gap-5 max-w-5xl mx-auto items-start mt-6">
  <DCard dense class="force-light" filter-class="sharp-shadow ss-br-2 ss-emerald-900">
    <DCardTitle class="text-lg font-bold font-serif mb-2 flex items-center">
      <DIcon icon="carbon:certificate" class="inline mr-1.5 text-emerald-700" /> Stabilité & Avenir
    </DCardTitle>
    <p class="text-neutral-800 text-sm leading-relaxed">
      Presque diplômé de mon université en Russie, avec déjà un premier emploi en ingénierie logicielle trouvé et sécurisé.
    </p>
    <div class="mt-4 flex gap-2">
      <DChip class="bg-emerald-700 text-white text-xs"><DIcon icon="carbon:checkmark-filled" class="inline mr-1" /> Études achevées</DChip>
    </div>
  </DCard>

  <DCard dense class="force-light" filter-class="sharp-shadow ss-br-2 ss-emerald-900">
    <DCardTitle class="text-lg font-bold font-serif mb-2 flex items-center">
      <DIcon icon="carbon:user-multiple" class="inline mr-1.5 text-emerald-700" /> L'Entourage
    </DCardTitle>
    <p class="text-neutral-800 text-sm leading-relaxed">
      Un groupe d'amis formidables et soudés, forgé tout au long de mes études, partageant mes passions et mes projets.
    </p>
    <div class="mt-4 flex gap-2">
      <DChip class="bg-emerald-800 text-white text-xs"><DIcon icon="carbon:collaborate" class="inline mr-1" /> Liens solides</DChip>
    </div>
  </DCard>

  <DCard dense class="force-light" filter-class="sharp-shadow ss-br-2 ss-emerald-900">
    <DCardTitle class="text-lg font-bold font-serif mb-2 flex items-center">
      <DIcon icon="carbon:location" class="inline mr-1.5 text-emerald-700" /> Le Projet Initial
    </DCardTitle>
    <p class="text-neutral-800 text-sm leading-relaxed">
      L’idée simple de m’installer durablement dans ma ville natale en Sibérie, dans le calme, la sérénité et la paix.
    </p>
    <div class="mt-4 flex gap-2">
      <DChip class="bg-emerald-900 text-white text-xs"><DIcon icon="carbon:compass" class="inline mr-1" /> Tranquillité</DChip>
    </div>
  </DCard>
</div>
---
layout: d-slide
color: red
compactTitle: true
dots: true
dotsOpacity: opacity-20
---

# Et puis tout a changé

<div class="grid grid-cols-2 gap-8 max-w-4xl mx-auto items-center mt-3">
  <div class="flex flex-col items-center">
    <div class="border-4 border-black p-1 bg-black sharp-shadow ss-br-3 ss-black rounded-lg">
      <img
        src="/img/fire-nation.gif"
        alt="Then everything changed when the Fire Nation attacked"
        class="w-full max-h-52 object-cover rounded"
      />
    </div>
    <p class="text-xs text-red-200 font-mono mt-2 text-center">
      « And then everything changed... »
    </p>
  </div>

  <div class="space-y-3">
<DQuote direction="left" class="!my-0">
<template #avatar>
  <DAvatar :frame="true" class="w-11 h-11 sharp-shadow ss-br-1 ss-black" />
</template>
<p class="text-xs font-serif text-neutral-900 leading-snug">
« La guerre a éclaté. Et même si physiquement rien ne me menaçait directement, l'atmosphère dans le pays a totalement basculé. Je ne me sentais plus du tout chez moi. »
</p>
</DQuote>

<DAlert type="warning" class="!my-0">
<p class="text-xs font-semibold text-neutral-900">
Une rupture morale et citoyenne : l’impossibilité de poursuivre ma vie comme si de rien n’était.
</p>
</DAlert>

<div class="flex gap-2 pt-1">
<DChip class="bg-red-950 text-red-200 text-xs font-mono"><DIcon icon="carbon:fire" class="inline mr-1" /> Rupture</DChip>
<DChip class="bg-white text-red-950 text-xs font-bold"><DIcon icon="carbon:compass" class="inline mr-1" /> Départ obligatoire</DChip>
</div>
  </div>
</div>
---
layout: d-dark
hypnosis: true
---

<div class="flex-1 flex flex-col items-center justify-center text-center gap-8">
  <DChip class="bg-red-600 text-white text-xs font-mono px-3 py-1"><DIcon icon="carbon:location-heart" class="inline mr-1" /> Ce que j'ai vraiment ressenti</DChip>
  <div class="bg-white -rotate-2 sharp-shadow ss-br-4 ss-red-600 px-12 py-8 max-w-3xl">
    <p class="text-4xl font-serif font-bold text-neutral-950 !leading-[1.3] !m-0">« J'ai eu l'impression d'avoir perdu ma place dans ce monde. »</p>
  </div>
  <div class="bg-neutral-950 rotate-1 sharp-shadow ss-br-2 ss-white px-6 py-3 max-w-xl">
    <p class="text-base text-white leading-relaxed !m-0">Aucun danger physique. Mais ma ville, mes amis, mon pays&nbsp;: plus rien ne ressemblait à un chez-moi.</p>
  </div>
</div>
---
layout: d-slide
color: red
floatingLetters: true
compactTitle: true
---

# Quel rapport avec la MIAGE ?

<div class="max-w-2xl mx-auto space-y-2 mt-1">
<DQuote direction="left" class="!my-0">
<template #avatar>
  <DAvatar :frame="true" class="w-11 h-11 sharp-shadow ss-br-1 ss-black" />
</template>
<p class="text-xs font-serif text-neutral-900 leading-snug font-bold">
« Vous vous dites sans doute : "Mais quel est le rapport entre la Sibérie, la guerre... et un Master MIAGE ?" »
</p>
</DQuote>

<DQuote direction="right" class="!my-0">
<template #avatar>
  <div class="d-avatar-icon d-avatar-icon--dark" title="L'Auditoire / Le Jury">
    <DIcon icon="carbon:user-multiple" class="text-xl" />
  </div>
</template>
<p class="text-xs font-serif text-neutral-800 leading-snug italic">
« On s'attendait à une soutenance classique sur l'ingénierie logicielle et la gestion de projet, pas à un récit géopolitique ! »
</p>
</DQuote>

<DAlert type="question" class="!my-0">
<p class="text-xs font-semibold text-neutral-900">
J'ai commencé mon récit d'un peu loin, c'est vrai. Mais ce détour est indispensable pour comprendre la motivation profonde qui m'anime aujourd'hui.
</p>
</DAlert>
</div>
---
layout: d-slide
color: cyan
character: profi
characterPosition: right
compactTitle: true
---

# Le vrai sens du code

<div class="max-w-xl space-y-4 mt-2">
  <DCard dense class="force-light" filter-class="sharp-shadow ss-br-2 ss-cyan-900">
    <DCardTitle class="text-base font-bold font-serif mb-1 flex items-center">
      <DIcon icon="carbon:code" class="inline mr-1.5 text-cyan-700" /> Coder pour les gens, pas pour l'écran
    </DCardTitle>
    <p class="text-neutral-800 text-xs leading-relaxed">
      Je termine mon Bachelor et déménage avec mon entreprise en Géorgie, où ma carrière décolle. Et j'y comprends quelque chose d'important :
    </p>
    <ul class="mt-2 space-y-1.5 text-xs text-neutral-800">
      <li class="flex items-start gap-1.5">
        <span class="text-cyan-700 font-bold">✦</span>
        <span>Écrire du code pour le simple plaisir technique ne m’intéressait pas professionnellement.</span>
      </li>
      <li class="flex items-start gap-1.5">
        <span class="text-cyan-700 font-bold">✦</span>
        <span>Ce qui me passionnait : <strong>résoudre les problèmes concrets de mes collègues et utilisateurs</strong>.</span>
      </li>
      <li class="flex items-start gap-1.5">
        <span class="text-cyan-700 font-bold">✦</span>
        <span>Contourner les descriptions floues du management pour aller chercher sur le terrain la vraie douleur et le feedback direct.</span>
      </li>
    </ul>
    <div class="mt-3 flex items-center justify-between border-t pt-2">
      <span class="text-[11px] text-neutral-500">Géorgie : une carrière qui décolle</span>
      <DChip class="bg-cyan-700 text-white text-xs">Développeur orienté utilisateur</DChip>
    </div>
  </DCard>
</div>
---
layout: d-slide
color: cyan
floatingLetters: true
---

<div class="flex-1 flex flex-col items-center justify-center text-center gap-8">
  <DChip class="bg-cyan-950 text-cyan-100 text-xs font-mono px-3 py-1"><DIcon icon="carbon:idea" class="inline mr-1" /> La leçon de Géorgie</DChip>
  <div class="bg-white -rotate-2 sharp-shadow ss-br-4 ss-cyan-900 px-12 py-8 max-w-3xl">
    <p class="text-4xl font-serif font-bold text-neutral-950 !leading-[1.3] !m-0">« Le code n'est qu'un outil. Ce qui m'anime, ce sont les personnes qui ont un problème à résoudre. »</p>
  </div>
  <div class="bg-neutral-950 rotate-1 sharp-shadow ss-br-2 ss-white px-6 py-3 max-w-xl">
    <p class="text-base text-white leading-relaxed !m-0">Coder pour quelqu'un d'autre ne m'a jamais motivé. Comprendre sa vraie douleur et la faire disparaître&nbsp;: si.</p>
  </div>
</div>
---
layout: d-slide
color: cyan
polyline: true
compactTitle: true
---

# Tenter l'Europe

<div class="grid grid-cols-2 gap-8 max-w-4xl mx-auto items-start mt-4">
  <DCard dense class="force-light" filter-class="sharp-shadow ss-br-2 ss-cyan-900">
    <DCardTitle class="text-base font-bold font-serif mb-2 flex items-center">
      <DIcon icon="carbon:sun" class="inline mr-1.5 text-cyan-700" /> La Géorgie, une étape
    </DCardTitle>
    <p class="text-neutral-800 text-xs leading-relaxed">
      Un pays magnifique, des gens d'une bonté rare, un très bon salaire. Mais je le savais&nbsp;: c'était une étape temporaire, pas vraiment ce que je voulais.
    </p>
    <div class="mt-3">
      <DChip class="bg-cyan-700 text-white text-xs"><DIcon icon="carbon:time" class="inline mr-1" /> Temporaire</DChip>
    </div>
  </DCard>

  <DCard dense class="force-light" filter-class="sharp-shadow ss-br-2 ss-cyan-900">
    <DCardTitle class="text-base font-bold font-serif mb-2 flex items-center">
      <DIcon icon="carbon:search" class="inline mr-1.5 text-cyan-700" /> Trouver un emploi en Europe
    </DCardTitle>
    <p class="text-neutral-800 text-xs leading-relaxed">
      Je voulais essayer de vivre en Europe et j'ai d'abord cherché du travail. La crise du marché, mon statut d'étranger… ça n'a pas marché.
    </p>
    <div class="mt-3">
      <DChip class="bg-neutral-800 text-white text-xs"><DIcon icon="carbon:close-filled" class="inline mr-1" /> Échec</DChip>
    </div>
  </DCard>
</div>

<div class="max-w-2xl mx-auto mt-4">
  <DAlert type="question" class="!my-0">
    <p class="text-xs font-semibold text-neutral-900">
      Puis une connaissance m'a recommandé une autre voie&nbsp;: reprendre des études à l'université.
    </p>
  </DAlert>
</div>
---
layout: d-slide
color: cyan
floatingLetters: true
compactTitle: true
---

# Le choix de l'université

<div class="grid grid-cols-2 gap-8 max-w-4xl mx-auto items-start mt-2">
  <DCard dense class="force-light" filter-class="sharp-shadow ss-br-2 ss-cyan-900">
    <DCardTitle class="text-sm font-bold font-serif mb-0 flex items-center justify-between text-neutral-900">
      <span class="flex items-center"><DIcon icon="carbon:briefcase" class="inline mr-1.5 text-neutral-600" /> Option A : Emploi direct</span>
    </DCardTitle>
    <div class="w-48 mx-auto my-0">
      <DStats
        class="stats--neutral"
        :titles="['Réseau', 'Langue', 'Master', 'Visa', 'Impact']"
        :values="[2, 5, 1, 2, 3]"
      />
    </div>
    <p class="text-[11px] text-neutral-600 mt-0 text-center italic">
      Obstacles de visa, intégration linguistique partielle, pas d'ancrage local pérenne.
    </p>
  </DCard>

  <DCard dense class="force-light" filter-class="sharp-shadow ss-br-2 ss-cyan-900">
    <DCardTitle class="text-sm font-bold font-serif mb-0 flex items-center justify-between text-cyan-950">
      <span class="flex items-center"><DIcon icon="carbon:education" class="inline mr-1.5 text-cyan-700" /> Option B : Un Master en Europe</span>
    </DCardTitle>
    <div class="w-48 mx-auto my-0">
      <DStats
        class="stats--cyan"
        :titles="['Réseau', 'Langue', 'Master', 'Visa', 'Impact']"
        :values="[5, 5, 5, 4, 5]"
      />
    </div>
    <p class="text-[11px] text-cyan-900 font-semibold mt-0 text-center">
      Terminer mon cursus par un Master, rencontrer des gens et me créer un nouvel entourage.
    </p>
  </DCard>
</div>
---
layout: d-dark
spinner: true
spinnerPosition: right
---

<div class="flex-1 flex flex-col items-center justify-center text-center gap-8">
  <DChip class="bg-cyan-500 text-cyan-950 text-xs font-mono px-3 py-1"><DIcon icon="carbon:user-multiple" class="inline mr-1" /> Le plus important</DChip>
  <div class="bg-white -rotate-2 sharp-shadow ss-br-4 ss-cyan-600 px-12 py-8 max-w-3xl">
    <p class="text-4xl font-serif font-bold text-neutral-950 !leading-[1.3] !m-0">« À l'université, je ne cherche pas seulement un diplôme&nbsp;: je cherche un nouvel entourage. »</p>
  </div>
  <div class="bg-neutral-950 rotate-1 sharp-shadow ss-br-2 ss-white px-6 py-3 max-w-xl">
    <p class="text-base text-white leading-relaxed !m-0">Et en étudiant dans la langue locale, ces nouveaux amis ne repartiront pas dans leurs pays à la fin des études.</p>
  </div>
</div>
---
layout: d-slide
color: yellow
spinner: true
character: idle
characterPosition: right
compactTitle: true
---

# Choisir ma voie

<div class="grid grid-cols-2 gap-6 max-w-4xl items-start mt-4">
  <DCard dense class="force-light" filter-class="sharp-shadow ss-br-2 ss-yellow-900">
    <DCardTitle class="text-base font-bold font-serif mb-2 flex items-center">
      <DIcon icon="carbon:flag" class="inline mr-1.5 text-amber-700" /> La France
    </DCardTitle>
    <p class="text-neutral-800 text-xs leading-relaxed">
      Tout simplement une préférence personnelle, forte et assumée.
    </p>
    <div class="mt-3">
      <DChip class="bg-amber-100 text-amber-900 text-xs">Coup de cœur</DChip>
    </div>
  </DCard>

  <DCard dense class="force-light" filter-class="sharp-shadow ss-br-2 ss-yellow-900">
    <DCardTitle class="text-base font-bold font-serif mb-2 flex items-center">
      <DIcon icon="carbon:terminal" class="inline mr-1.5 text-amber-700" /> L'informatique
    </DCardTitle>
    <ul class="space-y-1.5 text-xs text-neutral-800 leading-relaxed">
      <li class="flex items-start gap-1.5"><span class="text-amber-700 font-bold">✔</span><span>Mon domaine&nbsp;: plus de chances d'être admis.</span></li>
      <li class="flex items-start gap-1.5"><span class="text-amber-700 font-bold">✔</span><span>Moins de temps passé sur les cours.</span></li>
      <li class="flex items-start gap-1.5"><span class="text-amber-700 font-bold">✘</span><span>Mais apprendre à coder&nbsp;? Internet suffit, sans professeurs.</span></li>
    </ul>
  </DCard>
</div>

<div class="max-w-2xl mt-5">
  <DAlert type="warning" class="!my-0">
    <p class="text-xs font-semibold text-neutral-900">
      J'avais compris que la clé du succès, ce n'est pas la technique&nbsp;: c'est l'interaction avec les gens. Il me fallait une formation construite autour de ça.
    </p>
  </DAlert>
</div>
---
layout: d-slide
color: yellow
floatingLetters: true
dots: true
---

<div class="flex-1 flex flex-col items-center justify-center text-center gap-4 -mt-4">
  <DChip class="bg-yellow-950 text-yellow-300 text-xs font-mono px-3 py-1"><DIcon icon="carbon:search" class="inline mr-1" /> Et c'est là que je découvre…</DChip>
  <div class="bg-white -rotate-2 sharp-shadow ss-br-4 ss-black px-14 py-6">
    <p class="text-6xl font-serif font-bold text-neutral-950 tracking-wider !m-0">MIAGE</p>
    <p class="text-sm font-mono text-amber-800 !mt-2 !mb-0">Informatique · Management · Humain</p>
  </div>
  <p class="text-base text-neutral-900 max-w-xl leading-relaxed font-semibold">
    Exactement ma demande&nbsp;: la technique au service des organisations et des personnes.
  </p>
  <DCard dense class="force-light max-w-xl" filter-class="sharp-shadow ss-br-2 ss-yellow-900">
    <p class="text-xs text-neutral-800 leading-relaxed flex items-center gap-2 !my-0 text-left">
      <DIcon icon="carbon:mountain" class="text-2xl text-amber-700 shrink-0" />
      <span>J'ai envoyé mon dossier à toutes les MIAGE possibles… mais je rêvais de <strong>Grenoble</strong>&nbsp;: coup de foudre pour ces montagnes dès le premier regard.</span>
    </p>
  </DCard>
</div>
---
layout: d-slide
color: yellow
floatingLetters: true
compactTitle: true
---

# Relier les études à la réalité

<div class="grid grid-cols-2 gap-8 max-w-4xl mx-auto items-start mt-6">
  <DCard dense class="force-light" filter-class="sharp-shadow ss-br-2 ss-yellow-900">
    <DCardTitle class="text-lg font-bold font-serif mb-2 flex items-center text-amber-950">
      <DIcon icon="carbon:bullhorn" class="inline mr-1.5 text-amber-800" /> Le besoin d'être utile
    </DCardTitle>
    <ul class="space-y-2.5 text-sm text-neutral-800 leading-relaxed">
      <li class="flex items-start gap-2">
        <span class="text-amber-700 font-bold">✦</span>
        <span>Une formation purement théorique ne me suffisait pas.</span>
      </li>
      <li class="flex items-start gap-2">
        <span class="text-amber-700 font-bold">✦</span>
        <span>Le désir d'apporter immédiatement une valeur tangible à de vraies personnes.</span>
      </li>
      <li class="flex items-start gap-2">
        <span class="text-amber-700 font-bold">✦</span>
        <span>Gagner ma vie légalement et en toute autonomie en France.</span>
      </li>
    </ul>
    <div class="mt-4">
      <DChip class="bg-amber-100 text-amber-900 text-xs"><DIcon icon="carbon:certificate" class="inline mr-1" /> Indépendance</DChip>
    </div>
  </DCard>

  <DCard dense class="force-light" filter-class="sharp-shadow ss-br-2 ss-yellow-900">
    <DCardTitle class="text-lg font-bold font-serif mb-2 flex items-center text-amber-950">
      <DIcon icon="carbon:collaborate" class="inline mr-1.5 text-amber-800" /> La formule gagnante
    </DCardTitle>
    <ul class="space-y-2.5 text-sm text-neutral-800 leading-relaxed">
      <li class="flex items-start gap-2">
        <span class="text-yellow-600 font-bold">✔</span>
        <span><strong>Synergie totale :</strong> tester les concepts de gestion sur le terrain dès le lundi.</span>
      </li>
      <li class="flex items-start gap-2">
        <span class="text-yellow-600 font-bold">✔</span>
        <span><strong>Immersion française :</strong> rythme pro accélérant la maîtrise culturelle et linguistique.</span>
      </li>
      <li class="flex items-start gap-2">
        <span class="text-yellow-600 font-bold">✔</span>
        <span><strong>Double statut :</strong> étudiant universitaire et collaborateur engagé.</span>
      </li>
    </ul>
    <div class="mt-4">
      <DChip class="bg-amber-600 text-white text-xs"><DIcon icon="carbon:rocket" class="inline mr-1" /> Alternance MIAGE</DChip>
    </div>
  </DCard>
</div>
---
layout: d-slide
color: red
polyline: true
compactTitle: true
---

# Plus qu'un ticket Jira

<div class="grid grid-cols-2 gap-6 max-w-4xl mx-auto items-start mt-4">
  <DCard dense class="force-light" filter-class="sharp-shadow ss-br-2 ss-red-950">
    <DCardTitle class="text-base font-bold font-serif mb-2 flex items-center text-red-950">
      <DIcon icon="carbon:task-complete" class="inline mr-1.5 text-red-600" /> Une évaluation humaine de l'approche
    </DCardTitle>
    <p class="text-neutral-800 text-xs leading-relaxed">
      Hurence a été le seul endroit où l'on a cherché à <strong>comprendre ma manière d'aborder et de résoudre les problèmes</strong>, plutôt que de bêtement scanner des mots-clés techniques sur un CV.
    </p>
    <div class="mt-3 flex gap-2">
      <DChip class="bg-red-100 text-red-900 text-xs font-semibold"><DIcon icon="carbon:idea" class="inline mr-1" /> Posture de résolution</DChip>
    </div>
  </DCard>

  <DCard dense class="force-light" filter-class="sharp-shadow ss-br-2 ss-red-950">
    <DCardTitle class="text-base font-bold font-serif mb-2 flex items-center text-red-950">
      <DIcon icon="carbon:user-multiple" class="inline mr-1.5 text-red-600" /> Petite structure, grand impact
    </DCardTitle>
    <p class="text-neutral-800 text-xs leading-relaxed">
      Une entreprise à taille humaine qui m'offre la liberté d'aller au-delà de mes obligations formelles, d'interagir directement avec les décideurs et de peser sur les orientations réelles.
    </p>
    <div class="mt-3 flex gap-2">
      <DChip class="bg-red-700 text-white text-xs font-semibold"><DIcon icon="carbon:chart-network" class="inline mr-1" /> Influence décisionnelle</DChip>
    </div>
  </DCard>
</div>

<div class="max-w-2xl mx-auto mt-2">
  <DAlert type="warning" class="!my-0">
    <p class="text-xs font-bold text-neutral-900">
      « Moins de risques d'être un esclave qui transforme machinalement des tickets Jira en code : l'opportunité de construire des solutions utiles et pérennes. »
    </p>
  </DAlert>
</div>
---
layout: d-slide
color: red
polyline: true
dots: true
dotsOpacity: opacity-20
compactTitle: true
---

# Retrouver ma place

<div class="grid grid-cols-3 gap-4 max-w-4xl mx-auto items-stretch mt-4">
  <DCard dense class="force-light flex flex-col justify-between" filter-class="sharp-shadow ss-br-2 ss-red-950">
    <div>
      <DCardTitle class="text-sm font-bold font-serif mb-1.5 flex items-center text-red-950">
        <DIcon icon="carbon:compass" class="inline mr-1.5 text-red-700 text-base" /> 1. L'Exil & la Résilience
      </DCardTitle>
      <p class="text-neutral-800 text-xs leading-relaxed">
        Quitter ses repères, repartir de zéro et s'adapter dans l'urgence : une école de flexibilité et de sang-froid indispensable en gestion de crise.
      </p>
    </div>
    <div class="mt-3">
      <DChip class="bg-red-950 text-white text-[10px]">Adaptabilité</DChip>
    </div>
  </DCard>

  <DCard dense class="force-light flex flex-col justify-between" filter-class="sharp-shadow ss-br-2 ss-red-950">
    <div>
      <DCardTitle class="text-sm font-bold font-serif mb-1.5 flex items-center text-red-950">
        <DIcon icon="carbon:terminal" class="inline mr-1.5 text-red-700 text-base" /> 2. Le Code comme Moyen
      </DCardTitle>
      <p class="text-neutral-800 text-xs leading-relaxed">
        Le code pour le code ne m'anime pas : la technique n'a de sens que lorsqu'elle résout les blocages réels des personnes sur le terrain.
      </p>
    </div>
    <div class="mt-3">
      <DChip class="bg-red-800 text-white text-[10px]">Utilité concrète</DChip>
    </div>
  </DCard>

  <DCard dense class="force-light flex flex-col justify-between" filter-class="sharp-shadow ss-br-2 ss-red-950">
    <div>
      <DCardTitle class="text-sm font-bold font-serif mb-1.5 flex items-center text-red-950">
        <DIcon icon="carbon:user-multiple" class="inline mr-1.5 text-red-700 text-base" /> 3. L'Essence MIAGE
      </DCardTitle>
      <p class="text-neutral-800 text-xs leading-relaxed">
        L'équilibre parfait : connecter l'expertise technique aux besoins organisationnels et à la dynamique humaine des équipes.
      </p>
    </div>
    <div class="mt-3">
      <DChip class="bg-red-700 text-white text-[10px]">Homme & Système</DChip>
    </div>
  </DCard>
</div>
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
  <h1 class="text-left !text-3xl !mb-2 max-w-md">Merci pour votre écoute</h1>

  <div class="!my-1">
    <DQuote direction="left" class="!my-0">
      <template #avatar>
        <DAvatar class="w-11 h-11 sharp-shadow ss-br-1 ss-black" />
      </template>
      <p class="text-xs font-serif text-neutral-900 leading-snug">
        « Et me voilà aujourd'hui devant vous. Et visiblement, la socialisation se passe plutôt bien ! »
      </p>
    </DQuote>
  </div>

  <DCard dense class="force-light mt-2" filter-class="sharp-shadow ss-br-2 ss-black">
    <div class="flex flex-col gap-1.5">
      <div class="flex items-center justify-between border-b pb-1">
        <div>
          <DCardTitle class="text-base font-bold font-serif mb-0.5 flex items-center text-neutral-900">
            <DIcon icon="carbon:chat" class="inline mr-1.5 text-neutral-800" /> Échanges & Questions
          </DCardTitle>
          <p class="text-xs text-neutral-600">Master MIAGE · Université Grenoble Alpes · Alternance Hurence</p>
        </div>
        <DChip class="bg-green-600 text-white text-xs font-bold"><DIcon icon="carbon:checkmark-filled" class="inline mr-1" /> Prêt pour vos questions</DChip>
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
