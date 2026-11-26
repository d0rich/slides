<script setup lang="ts">
import { DAnimationFloatingLetter } from '@d0rich/esprit-design'

defineProps<{
  class?: string
}>()
</script>

<template>
  <div class="slidev-layout d-content h-full w-full relative overflow-hidden font-dialog text-white">
    <!-- Floating Letters & Lines in Background -->
    <div class="absolute inset-0 pointer-events-none opacity-25 z-0" aria-hidden="true">
      <DAnimationFloatingLetter class="absolute w-44 top-6 left-12" path-class="fill-cyan-500" />
      <DAnimationFloatingLetter class="absolute w-36 bottom-12 right-20" path-class="fill-red-500" />
      <DAnimationFloatingLetter class="absolute w-52 top-1/3 right-1/4 opacity-40" path-class="fill-green-500" />
      <svg
        height="100%"
        width="100%"
        class="absolute top-0 w-full h-full sharp-shadow ss-r-4 ss-b-2"
        viewBox="70 0 10 100"
        preserveAspectRatio="xMidYMin"
      >
        <rect class="fill-red-700/60 transition-colors" x="0" y="0" width="100" height="100" />
      </svg>
    </div>

    <!-- Slide Content -->
    <div class="relative z-10 h-full w-full flex flex-col p-10 overflow-y-auto" :class="$props.class">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.d-content {
  background: radial-gradient(#262626, #171717);
}

:deep(h1) {
  @apply text-5xl font-serif font-bold text-center mb-6 tracking-wide text-white;
  text-shadow: 2px 2px 0px rgba(0, 0, 0, 0.8);
}

:deep(h2) {
  @apply text-2xl font-serif text-neutral-200 mb-4;
}

:deep(p) {
  @apply text-neutral-300 leading-relaxed;
}
</style>
