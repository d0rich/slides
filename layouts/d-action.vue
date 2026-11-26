<script setup lang="ts">
import { DAnimationHypnosis } from '@d0rich/esprit-design'

defineProps<{
  class?: string
}>()
</script>

<template>
  <div class="slidev-layout d-action h-full w-full relative overflow-hidden font-dialog text-white">
    <!-- Red persona background styling with hypnosis and semitransparent halftone overlay -->
    <div class="absolute inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      <div class="absolute inset-0 d-dots-overlay opacity-20" />
      <DAnimationHypnosis class="absolute -right-24 -bottom-24 w-[480px] rotate-45" />
      <DAnimationHypnosis class="absolute -left-20 -top-20 w-80 -rotate-12" />
    </div>

    <!-- Slide Content -->
    <div class="relative z-10 h-full w-full flex flex-col p-10 overflow-hidden" :class="$props.class">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.d-action {
  background: radial-gradient(#ef4444, #991b1b);
}

:deep(h1) {
  @apply text-5xl font-serif font-black text-center mb-6 tracking-wide text-white;
  text-shadow: 3px 3px 0px rgba(0, 0, 0, 0.6);
}

:deep(h2) {
  @apply text-2xl font-serif font-bold text-red-100 mb-4;
}

:deep(p) {
  @apply text-white/95 leading-relaxed;
}
</style>
