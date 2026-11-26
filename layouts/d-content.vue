<script setup lang="ts">
import { DAnimationFloatingLetter } from '@d0rich/esprit-design'
import DBackgroundLine from '../components/DBackgroundLine.vue'

defineProps<{
  class?: string
}>()
</script>

<template>
  <div class="slidev-layout d-content h-full w-full relative font-dialog text-white">
    <!-- Background Line (Fully opaque, centered) -->
    <DBackgroundLine preset="sections" color="fill-red-700" />

    <!-- Dynamic Letter Shapes copied directly from d0rich.me ContentSection -->
    <div class="absolute inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      <DAnimationFloatingLetter
        class="absolute w-56 inset-0 left-1/3 mx-auto"
        path-class="fill-red-700"
      />
      <DAnimationFloatingLetter
        class="absolute w-32 inset-0 bottom-1/2 right-2/3 m-auto"
        path-class="fill-cyan-500"
      />
      <DAnimationFloatingLetter
        class="absolute w-52 inset-0 left-1/3 m-auto"
        path-class="fill-red-800"
      />
      <DAnimationFloatingLetter
        class="absolute w-60 inset-0 bottom-1/3 left-3/4 m-auto"
        path-class="fill-cyan-600"
      />
      <DAnimationFloatingLetter
        class="absolute w-48 inset-0 top-1/2 right-1/3 m-auto"
        path-class="fill-green-600"
      />
      <DAnimationFloatingLetter
        class="absolute w-80 inset-0 top-3/4 left-1/4 m-auto"
        path-class="fill-red-700"
      />
    </div>

    <!-- Slide Content -->
    <div class="relative z-10 h-full w-full flex flex-col p-10" :class="$props.class">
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
