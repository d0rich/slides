<script setup lang="ts">
import { DAnimationSpinner } from '@d0rich/esprit-design'

defineProps<{
  class?: string
}>()
</script>

<template>
  <div class="slidev-layout d-story h-full w-full relative overflow-hidden font-dialog text-neutral-900">
    <!-- Spinning polygon star background animation -->
    <div class="absolute inset-0 pointer-events-none opacity-30 z-0 overflow-hidden" aria-hidden="true">
      <div class="absolute -right-32 top-1/2 -translate-y-1/2 w-[550px] h-[550px]">
        <DAnimationSpinner class="w-full h-full" />
      </div>
    </div>

    <!-- Slide Content -->
    <div class="relative z-10 h-full w-full flex flex-col p-10 overflow-y-auto" :class="$props.class">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.d-story {
  background: var(--d-card-x-ray--idle__white), radial-gradient(#fde047, #ca8a04);
}

:deep(h1) {
  background: var(--d-card-x-ray--idle__color), #171717;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  @apply text-5xl font-serif font-bold text-center mb-6 tracking-wide;
  text-shadow: 0 4px 12px rgba(202, 138, 4, 0.4);
}

:deep(h2) {
  @apply text-2xl font-serif text-amber-950 font-bold mb-4;
}

:deep(p) {
  @apply text-neutral-900 leading-relaxed;
}
</style>
