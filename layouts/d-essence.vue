<script setup lang="ts">
import { DAnimationHypnosis } from '@d0rich/esprit-design'
import DCharacter from '../components/DCharacter.vue'

defineProps<{
  class?: string
}>()
</script>

<template>
  <div class="slidev-layout d-essence h-full w-full relative overflow-hidden font-dialog text-white">
    <!-- Background hypnosis accents and monumental character copied from d0rich.me SkillsSection -->
    <div class="absolute inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      <DAnimationHypnosis
        class="absolute inset-0 mx-auto right-2/3 top-20 w-80 -rotate-12"
      />
      <DAnimationHypnosis
        class="absolute inset-0 m-auto left-1/4 bottom-32 w-96 rotate-12"
      />
      <DAnimationHypnosis class="absolute -left-36 bottom-5 w-96" />
      <!-- Monumental action silhouette centered at auto 100vh height from d0rich.me -->
      <div class="absolute inset-0 flex items-center justify-center">
        <DCharacter pose="action" color="white" class="h-full w-auto max-w-none" />
      </div>
    </div>

    <!-- Slide Content -->
    <div class="relative z-10 h-full w-full flex flex-col p-10" :class="$props.class">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.d-essence {
  background: radial-gradient(#22d3ee, #0e7490);
}

:deep(h1) {
  @apply text-5xl font-serif font-bold text-center mb-6 tracking-wide text-white;
  text-shadow: 2px 2px 0px rgba(14, 116, 144, 0.8);
}

:deep(h2) {
  @apply text-2xl font-serif text-cyan-100 mb-4;
}

:deep(.card__content) {
  @apply text-neutral-900;
}
</style>
