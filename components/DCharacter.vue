<script lang="ts">
export type CharacterPose = 'idle' | 'action' | 'profi'

export default {
  name: 'DCharacter'
}
</script>

<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    pose: CharacterPose
    color?: string
    shapeClass?: string | Record<string, boolean>
  }>(),
  {
    color: 'white',
    shapeClass: ''
  }
)

const shapeSrc = computed(() => {
  if (props.pose === 'action') {
    if (props.color === 'cyan' || props.color === 'cyan-400') {
      return '/img/character/action-shape-cyan-400.svg'
    }
    return '/img/character/action-shape-white.svg'
  }

  if (props.pose === 'idle') {
    if (props.color === 'yellow' || props.color === 'yellow-400') {
      return '/img/character/idle-shape-yellow-400.svg'
    }
    if (props.color === 'yellow-200') {
      return '/img/character/idle-shape-yellow-200.svg'
    }
    if (props.color === 'yellow-300') {
      return '/img/character/idle-shape-yellow-300.svg'
    }
    return '/img/character/idle-shape-white.svg'
  }

  return '/img/character/profi-shape-white.svg'
})
</script>

<template>
  <div class="d-character-shape relative w-full h-full flex items-center justify-center">
    <img
      :src="shapeSrc"
      :alt="`${pose} character shape`"
      class="w-full h-full object-contain pointer-events-none select-none"
      :class="shapeClass"
    />
  </div>
</template>

<style scoped>
.d-character-shape {
  isolation: isolate;
}
</style>
