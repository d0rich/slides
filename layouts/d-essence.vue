<script setup lang="ts">
import { DAnimationHypnosis } from '@d0rich/esprit-design'

defineProps<{
  class?: string
}>()
</script>

<template>
  <div class="slidev-layout d-essence h-full w-full relative overflow-hidden font-dialog text-white">
    <!-- Background hypnosis accents -->
    <div class="absolute inset-0 pointer-events-none opacity-40 z-0 overflow-hidden" aria-hidden="true">
      <DAnimationHypnosis class="absolute -right-20 -top-20 w-80 rotate-12" />
      <DAnimationHypnosis class="absolute -left-24 -bottom-24 w-96 -rotate-12" />
      <DAnimationHypnosis class="absolute left-1/2 bottom-10 w-64 -translate-x-1/2 opacity-30" />
    </div>

    <!-- Slide Content -->
    <div class="relative z-10 h-full w-full flex flex-col p-10 overflow-y-auto" :class="$props.class">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.d-essence {
  background: var(--d-card-x-ray--action__white), radial-gradient(#22d3ee, #0e7490);
}

:deep(h1) {
  background: var(--d-card-x-ray--action__color), #ffffff;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  @apply text-5xl font-serif font-bold text-center mb-6 tracking-wide;
  text-shadow: 0 4px 12px rgba(14, 116, 144, 0.4);
}

:deep(h2) {
  @apply text-2xl font-serif text-cyan-100 mb-4;
}

:deep(p) {
  @apply text-white/95 leading-relaxed;
}
</style>
