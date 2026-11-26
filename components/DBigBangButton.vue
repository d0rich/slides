<script setup lang="ts">
import { computed, useSlots } from 'vue'
import { DBigBangButton as EspritDBigBangButton } from '@d0rich/esprit-design'

const props = defineProps<{
  text?: string
  to?: any
  tag?: string
}>()

const slots = useSlots()

const computedText = computed(() => {
  if (props.text) return props.text
  if (slots.default) {
    const vnodes = slots.default()
    const extracted = vnodes
      .map((v) => (typeof v.children === 'string' ? v.children : ''))
      .join('')
      .trim()
    if (extracted) return extracted
  }
  return 'ALL-OUT ATTACK'
})
</script>

<template>
  <EspritDBigBangButton :text="computedText" :to="to" :tag="tag" v-bind="$attrs" />
</template>
