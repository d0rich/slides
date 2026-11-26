<script lang="ts">
export type MaskType = 'wolf' | 'owl' | 'spider'

export default {
  name: 'DMask'
}
</script>

<script setup lang="ts">
const props = defineProps({
  mask: {
    type: String as () => MaskType,
    required: true
  },
  outline: Boolean,
  color: Boolean
})

function getAsset(mask: MaskType) {
  const variant = `${mask}${props.outline ? '-outline' : ''}${props.color ? '-color' : ''}.webp`
  return `/img/masks/${variant}`
}
</script>

<template>
  <div class="d-mask-container inline-block">
    <Transition name="mask" mode="out-in">
      <img
        :key="`${mask}-${outline}-${color}`"
        :src="getAsset(mask)"
        :alt="`${mask} mask`"
        class="h-full object-contain"
      />
    </Transition>
  </div>
</template>

<style scoped>
.mask-enter-active,
.mask-leave-active {
  transition: all 0.3s ease;
}

.mask-enter-from {
  opacity: 0;
  transform: translateX(-2.5rem);
}

.mask-leave-to {
  opacity: 0;
  transform: translateX(2.5rem);
}
</style>
