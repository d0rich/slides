<script setup lang="ts">
import DSlide from './d-slide.vue'

withDefaults(
  defineProps<{
    class?: string
    polyline?: boolean
    polylinePreset?: 'sections' | 'skills' | 'custom'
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
    titleSize?: 'default' | 'compact' | 'sm' | 'xs'
  }>(),
  {
    polyline: false,
    polylinePreset: 'sections',
    floatingLetters: false,
    character: 'none',
    characterPosition: 'right',
    characterColor: 'white',
    spinner: false,
    spinnerPosition: 'left',
    hypnosis: false,
    dots: true,
    dotsColor: 'white',
    dotsOpacity: 'opacity-10',
    compactTitle: false,
    titleCompact: false,
    titleSize: 'default'
  }
)
</script>

<template>
  <DSlide
    v-bind="$props"
    color="neutral"
    class="d-dark"
    :class="$props.class"
  >
    <slot />
  </DSlide>
</template>

<style scoped>
.d-dark :deep(h1) {
  @apply text-white;
  text-shadow: 2px 2px 0px rgba(0, 0, 0, 0.9);
}
</style>
