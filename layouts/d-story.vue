<script setup lang="ts">
import { DAnimationSpinner } from '@d0rich/esprit-design'
import DCharacter from '../components/DCharacter.vue'

defineProps<{
  class?: string
}>()
</script>

<template>
  <div class="slidev-layout d-story h-full w-full relative overflow-hidden font-dialog text-neutral-900">
    <!-- Spinning polygon star background and idle character on the right (like d0rich.me) -->
    <div class="absolute inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      <DAnimationSpinner class="absolute -left-10 top-1/3 w-[260px] h-[260px]" />
      <DCharacter pose="idle" color="white" class="d-story-character" />
    </div>

    <!-- Slide Content -->
    <div class="relative z-10 h-full w-full flex flex-col p-10" :class="$props.class">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.d-story {
  container-type: size;
  background: radial-gradient(#fde047, #ca8a04);
}

.d-story-character {
  position: absolute;
  left: calc(80cqw - 50cqh);
  top: -25cqh;
  width: 150cqh;
  height: 150cqh;
}

:deep(h1) {
  @apply text-5xl font-serif font-bold text-center mb-6 tracking-wide text-neutral-900;
  text-shadow: 2px 2px 0px rgba(253, 224, 71, 0.8);
}

:deep(h2) {
  @apply text-2xl font-serif text-amber-950 font-bold mb-4;
}
</style>
