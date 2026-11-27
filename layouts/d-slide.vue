<script setup lang="ts">
import { computed } from 'vue'
import {
  DAnimationFloatingLetter,
  DAnimationHypnosis,
  DAnimationSpinner
} from '@d0rich/esprit-design'
import DBackgroundLine from '../components/DBackgroundLine.vue'
import DCharacter, { type CharacterPose } from '../components/DCharacter.vue'

const props = withDefaults(
  defineProps<{
    class?: string
    color?: 'emerald' | 'cyan' | 'yellow' | 'red' | 'neutral'
    bg?: string
    polyline?: boolean
    polylinePreset?: 'sections' | 'skills' | 'custom'
    polylineColor?: string
    floatingLetters?: boolean
    character?: 'idle' | 'action' | 'profi' | 'none'
    characterPosition?: 'right' | 'left' | 'center'
    characterColor?: string
    spinner?: boolean
    spinnerPosition?: 'left' | 'right'
    hypnosis?: boolean
    dots?: boolean
    dotsColor?: 'black' | 'white'
    dotsOpacity?: string
    compactTitle?: boolean
    titleCompact?: boolean
    titleSize?: 'default' | 'sm' | 'md' | 'lg' | 'compact' | 'xs'
  }>(),
  {
    color: 'cyan',
    polyline: false,
    polylinePreset: 'sections',
    floatingLetters: false,
    character: 'none',
    characterPosition: 'right',
    characterColor: 'white',
    spinner: false,
    spinnerPosition: 'left',
    hypnosis: false,
    dots: false,
    dotsColor: undefined,
    dotsOpacity: 'opacity-15',
    compactTitle: false,
    titleCompact: false,
    titleSize: 'default'
  }
)

const isTitleCompact = computed(() => {
  return (
    props.compactTitle ||
    props.titleCompact ||
    props.titleSize === 'compact' ||
    props.titleSize === 'sm' ||
    props.titleSize === 'xs'
  )
})

const isTitleXs = computed(() => props.titleSize === 'xs')

const resolvedDotsColor = computed(() => {
  if (props.dotsColor) return props.dotsColor
  return props.color === 'yellow' ? 'black' : 'white'
})

const bgStyle = computed(() => {
  if (props.bg) return { background: props.bg }
  if (props.color === 'emerald') return { background: 'radial-gradient(#10b981, #065f46)' }
  if (props.color === 'yellow') return { background: 'radial-gradient(#fde047, #ca8a04)' }
  if (props.color === 'red') return { background: 'radial-gradient(#ef4444, #991b1b)' }
  if (props.color === 'neutral') return { background: 'radial-gradient(#262626, #171717)' }
  // default: cyan
  return { background: 'radial-gradient(#22d3ee, #0e7490)' }
})

// Polyline on colored background: contrast against background and text
const polylineColorClass = computed(() => {
  if (props.polylineColor) return props.polylineColor
  if (props.color === 'neutral') return 'bg-neutral-700'
  if (props.color === 'red') return 'bg-neutral-300'
  return 'bg-white'
})

// Background elements on colored bg should be white or light
const letterColors = computed(() => {
  if (props.color === 'neutral') {
    return [
      'fill-neutral-500',
      'fill-neutral-600',
      'fill-neutral-700',
      'fill-neutral-600',
      'fill-neutral-800',
      'fill-neutral-700'
    ]
  }
  // Light / white fills on colored backgrounds
  return [
    'fill-white/80',
    'fill-white/50',
    'fill-white/70',
    'fill-white/40',
    'fill-white/60',
    'fill-white/75'
  ]
})
</script>

<template>
  <div
    class="slidev-layout d-slide h-full w-full relative font-dialog"
    :class="[
      `d-slide--${color}`,
      color === 'yellow' ? 'text-neutral-900' : 'text-white',
      isTitleCompact ? 'd-slide--title-compact compact-title' : '',
      isTitleXs ? 'd-slide--title-xs' : ''
    ]"
    :style="bgStyle"
  >
    <!-- Background layer -->
    <div class="absolute inset-0 pointer-events-none z-0" aria-hidden="true">
      <!-- Polyline -->
      <DBackgroundLine
        v-if="polyline"
        :preset="polylinePreset"
        :color="polylineColorClass"
      />

      <!-- Halftone Dots -->
      <div
        v-if="dots"
        class="absolute inset-0"
        :class="[
          resolvedDotsColor === 'white' ? 'd-dots-overlay-white' : 'd-dots-overlay',
          dotsOpacity
        ]"
      />

      <!-- Hypnosis Spirals -->
      <template v-if="hypnosis">
        <DAnimationHypnosis
          class="absolute inset-0 mx-auto right-2/3 top-20 w-80 -rotate-12 text-white/80 fill-white/80"
        />
        <DAnimationHypnosis
          class="absolute inset-0 m-auto left-1/4 bottom-32 w-96 rotate-12 text-white/80 fill-white/80"
        />
        <DAnimationHypnosis class="absolute -left-36 bottom-5 w-96 text-white/80 fill-white/80" />
      </template>

      <!-- Spinner -->
      <template v-if="spinner">
        <DAnimationSpinner
          v-if="spinnerPosition === 'left'"
          class="absolute -left-10 top-1/3 w-[260px] h-[260px] text-white/80 fill-white/80"
        />
        <DAnimationSpinner
          v-else
          class="absolute -right-10 top-1/3 w-[260px] h-[260px] text-white/80 fill-white/80"
        />
      </template>

      <!-- Harmonized Floating Letters -->
      <template v-if="floatingLetters">
        <DAnimationFloatingLetter
          class="absolute w-56 inset-0 left-1/3 mx-auto"
          :path-class="letterColors[0]"
        />
        <DAnimationFloatingLetter
          class="absolute w-32 inset-0 bottom-1/2 right-2/3 m-auto"
          :path-class="letterColors[1]"
        />
        <DAnimationFloatingLetter
          class="absolute w-52 inset-0 left-1/3 m-auto"
          :path-class="letterColors[2]"
        />
        <DAnimationFloatingLetter
          class="absolute w-60 inset-0 bottom-1/3 left-3/4 m-auto"
          :path-class="letterColors[3]"
        />
        <DAnimationFloatingLetter
          class="absolute w-48 inset-0 top-1/2 right-1/3 m-auto"
          :path-class="letterColors[4]"
        />
        <DAnimationFloatingLetter
          class="absolute w-80 inset-0 top-3/4 left-1/4 m-auto"
          :path-class="letterColors[5]"
        />
      </template>

      <!-- Character Silhouette -->
      <template v-if="character !== 'none'">
        <!-- Right Position (authentic d0rich.me formula) -->
        <div
          v-if="characterPosition === 'right'"
          class="d-slide-character-right"
        >
          <DCharacter
            :pose="character as CharacterPose"
            :color="characterColor"
            class="h-full w-full max-w-none"
          />
        </div>

        <!-- Center Position -->
        <div
          v-else-if="characterPosition === 'center'"
          class="absolute inset-0 flex items-center justify-center"
        >
          <DCharacter
            :pose="character as CharacterPose"
            :color="characterColor"
            class="h-full w-auto max-w-none"
          />
        </div>

        <!-- Left Position -->
        <div
          v-else-if="characterPosition === 'left'"
          class="d-slide-character-left"
        >
          <DCharacter
            :pose="character as CharacterPose"
            :color="characterColor"
            class="h-full w-full max-w-none"
          />
        </div>
      </template>
    </div>

    <!-- Slide Content -->
    <div
      class="relative z-10 h-full w-full flex flex-col p-10"
      :class="$props.class"
    >
      <slot />
    </div>
  </div>
</template>

<style scoped>
.d-slide {
  container-type: size;
}

.d-slide-character-right {
  position: absolute;
  left: calc(60cqw - 50cqh);
  top: -25cqh;
  width: 150cqh;
  height: 150cqh;
}

.d-slide-character-left {
  position: absolute;
  right: calc(60cqw - 50cqh);
  top: -25cqh;
  width: 150cqh;
  height: 150cqh;
}

/* Headings for light backgrounds (yellow) */
.d-slide--yellow :deep(h1) {
  @apply text-5xl font-serif font-bold text-center mb-6 tracking-wide text-neutral-900;
  text-shadow: 2px 2px 0px rgba(253, 224, 71, 0.8);
}
.d-slide--yellow :deep(h2) {
  @apply text-2xl font-serif text-amber-950 font-bold mb-4;
}

/* Headings for saturated / dark backgrounds */
.d-slide--cyan :deep(h1) {
  @apply text-5xl font-serif font-bold text-center mb-6 tracking-wide text-white;
  text-shadow: 2px 2px 0px rgba(14, 116, 144, 0.8);
}
.d-slide--cyan :deep(h2) {
  @apply text-2xl font-serif text-cyan-100 mb-4;
}

.d-slide--red :deep(h1) {
  @apply text-5xl font-serif font-bold text-center mb-6 tracking-wide text-white;
  text-shadow: 2px 2px 0px rgba(0, 0, 0, 0.6);
}
.d-slide--red :deep(h2) {
  @apply text-2xl font-serif text-red-100 mb-4;
}

.d-slide--emerald :deep(h1) {
  @apply text-5xl font-serif font-bold text-center mb-6 tracking-wide text-white;
  text-shadow: 2px 2px 0px rgba(6, 95, 70, 0.8);
}
.d-slide--emerald :deep(h2) {
  @apply text-2xl font-serif text-emerald-100 mb-4;
}

.d-slide--neutral :deep(h1) {
  @apply text-5xl font-serif font-bold text-center mb-6 tracking-wide text-white;
  text-shadow: 2px 2px 0px rgba(0, 0, 0, 0.8);
}
.d-slide--neutral :deep(h2) {
  @apply text-2xl font-serif text-neutral-200 mb-4;
}

:deep(.card__content) {
  @apply text-neutral-900;
}

/* Compact Title Option */
.d-slide--title-compact {
  padding-top: 1.5rem !important;
}

.d-slide--title-compact :deep(h1) {
  font-size: 2rem !important;
  line-height: 2.25rem !important;
  margin-bottom: 0.75rem !important;
}

.d-slide--title-compact :deep(h2) {
  font-size: 1.25rem !important;
  line-height: 1.5rem !important;
  margin-bottom: 0.5rem !important;
}

.d-slide--title-xs {
  padding-top: 1rem !important;
}

.d-slide--title-xs :deep(h1) {
  font-size: 1.6rem !important;
  line-height: 1.85rem !important;
  margin-bottom: 0.5rem !important;
}
</style>
