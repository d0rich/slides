<script setup lang="ts">
defineProps<{
  class?: string
  dots?: boolean
}>()
</script>

<template>
  <div class="slidev-layout d-default h-full w-full relative overflow-hidden font-dialog text-neutral-100 bg-neutral-900">
    <!-- Halftone dots background overlay -->
    <div class="absolute inset-0 pointer-events-none d-dots-overlay-white opacity-10 z-0" aria-hidden="true" />

    <!-- Slide Header/Footer accents -->
    <div class="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-red-600 via-amber-500 to-cyan-500 z-20" />

    <!-- Slide Content -->
    <div class="relative z-10 h-full w-full flex flex-col p-10 overflow-y-auto" :class="$props.class">
      <slot />
    </div>

    <!-- Small footer mark -->
    <div class="absolute bottom-3 right-6 z-20 text-xs text-neutral-500 font-mono tracking-wider">
      d0rich • esprit-design
    </div>
  </div>
</template>

<style scoped>
:deep(h1) {
  @apply text-4xl font-serif font-bold text-white mb-4;
  text-shadow: 2px 2px 0px rgba(0, 0, 0, 0.5);
}

:deep(h2) {
  @apply text-xl font-serif text-neutral-300 mb-4;
}

:deep(p) {
  @apply text-neutral-300 leading-relaxed;
}
</style>
