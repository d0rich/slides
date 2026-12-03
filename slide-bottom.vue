<script setup lang="ts">
import { computed } from 'vue'
import { useNav, useSlideContext } from '@slidev/client'

/**
 * Persona-style slide number, rendered on every slide.
 *
 * Deck-wide options (first slide's frontmatter / headmatter):
 *   slideNumbers: true | false     – turn numbering on/off (default: true)
 *   slideNumbersTotal: true | false – show "07 / 16" instead of "07" (default: true)
 *   slideNumbersPosition: 'right' | 'left' (default: 'right')
 *
 * Per-slide option:
 *   slideNumber: false             – hide the number on that slide
 *
 * Cover slides (layout: d-intro) never show a number.
 */
const { $page, $frontmatter, $slidev } = useSlideContext()
const { total } = useNav()

const configs = computed(() => ($slidev?.configs ?? {}) as Record<string, any>)

const visible = computed(() => {
  if (configs.value.slideNumbers === false) return false
  if (($frontmatter as any)?.slideNumber === false) return false
  if (($frontmatter as any)?.layout === 'd-intro') return false
  return true
})

const showTotal = computed(() => configs.value.slideNumbersTotal !== false)
const position = computed(() => configs.value.slideNumbersPosition === 'left' ? 'left' : 'right')

const pad = (n: number) => String(n).padStart(2, '0')
</script>

<template>
  <div
    v-if="visible"
    class="d-slide-number absolute bottom-5 z-30 pointer-events-none select-none"
    :class="position === 'left' ? 'left-6' : 'right-6'"
    aria-hidden="true"
  >
    <div class="bg-neutral-950 text-white -rotate-3 sharp-shadow ss-br-2 ss-white px-3 py-0.5 flex items-baseline gap-1 font-mono">
      <span class="text-xl font-bold leading-none">{{ pad($page) }}</span>
      <span v-if="showTotal" class="text-xs text-white/60 leading-none">/ {{ pad(total) }}</span>
    </div>
  </div>
</template>
