<script setup lang="ts">
import { DQuote as DQuoteOrig } from '@d0rich/esprit-design'

withDefaults(
  defineProps<{
    direction?: 'left' | 'right'
    author?: string
  }>(),
  {
    direction: 'right',
    author: ''
  }
)
</script>

<template>
  <!-- If avatar slot is provided, display bubble with avatar next to tail -->
  <div
    v-if="$slots.avatar"
    class="d-quote-avatar-wrapper flex gap-3 items-end isolate !my-1"
    :class="{
      'justify-end': direction === 'left',
      'justify-start': direction === 'right'
    }"
  >
    <!-- Avatar on the left for right-pointing tail (direction === 'right') -->
    <div
      v-if="direction === 'right'"
      class="d-quote-avatar shrink-0 mb-3 z-10 w-11 h-11 flex items-center justify-center select-none"
    >
      <slot name="avatar" />
    </div>

    <!-- Bubble content -->
    <div class="flex-1 max-w-[calc(100%-3.5rem)]">
      <DQuoteOrig :direction="direction" v-bind="$attrs" class="!my-0">
        <slot />
        <div
          v-if="author"
          class="d-quote__author flex items-center gap-1 mt-1 pt-0.5 border-t border-black/10 opacity-75"
          :class="direction === 'right' ? 'justify-start' : 'justify-end'"
        >
          <span class="text-[9px] font-mono text-neutral-600 font-semibold uppercase tracking-wider">
            {{ author }}
          </span>
        </div>
      </DQuoteOrig>
    </div>

    <!-- Avatar on the right for left-pointing tail (direction === 'left') -->
    <div
      v-if="direction === 'left'"
      class="d-quote-avatar shrink-0 mb-3 z-10 w-11 h-11 flex items-center justify-center select-none"
    >
      <slot name="avatar" />
    </div>
  </div>

  <!-- Standard DQuote when no avatar slot is passed -->
  <DQuoteOrig v-else :direction="direction" v-bind="$attrs">
    <slot />
    <div
      v-if="author"
      class="d-quote__author flex items-center gap-1 mt-1 pt-0.5 border-t border-black/10 opacity-75"
      :class="direction === 'right' ? 'justify-start' : 'justify-end'"
    >
      <span class="text-[9px] font-mono text-neutral-600 font-semibold uppercase tracking-wider">
        {{ author }}
      </span>
    </div>
  </DQuoteOrig>
</template>
