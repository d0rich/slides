<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    size?: number | string
    color?: string
    rating?: number
    max?: number
    filterClass?: string
    class?: string
    animated?: boolean
  }>(),
  {
    size: 24,
    color: '#facc15', // yellow-400
    rating: undefined,
    max: 5,
    filterClass: '',
    class: '',
    animated: false
  }
)

const starPath = 'M50,0 L63,33 L98,35 L70,59 L79,91 L50,72 L21,91 L30,59 L2,35 L37,33 Z'

const resolvedSize = computed(() => {
  return typeof props.size === 'number' ? `${props.size}px` : props.size
})
</script>

<template>
  <!-- Multi-star rating mode -->
  <div v-if="rating !== undefined" class="inline-flex items-center gap-1" :class="[$props.class, filterClass]">
    <svg
      v-for="index in max"
      :key="index"
      viewBox="0 0 100 100"
      :width="resolvedSize"
      :height="resolvedSize"
      class="inline-block"
      :class="[animated ? 'animate-pulse' : '']"
    >
      <polygon
        :points="'50,0 63,33 98,35 70,59 79,91 50,72 21,91 30,59 2,35 37,33'"
        :fill="index <= rating ? color : 'transparent'"
        :stroke="color"
        stroke-width="6"
        stroke-linejoin="round"
      />
    </svg>
  </div>

  <!-- Single decorative Persona star -->
  <svg
    v-else
    viewBox="0 0 100 100"
    :width="resolvedSize"
    :height="resolvedSize"
    class="inline-block"
    :class="[$props.class, filterClass, animated ? 'animate-spin' : '']"
  >
    <polygon
      :points="'50,0 63,33 98,35 70,59 79,91 50,72 21,91 30,59 2,35 37,33'"
      :fill="color"
      stroke="#000000"
      stroke-width="5"
      stroke-linejoin="round"
    />
  </svg>
</template>
