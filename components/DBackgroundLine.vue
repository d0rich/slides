<script setup lang="ts">
import { ref, computed, watch, onMounted, nextTick } from 'vue'
import { type LineEdge } from '@d0rich/esprit-design'
import {
  defaultSectionsLine,
  defaultStoryLine,
  generateCssPolygonKeyframes,
  getFinalPolygonPoints,
  getInitialPolygonPoints
} from '../utils/polygon'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(
  defineProps<{
    preset?: 'sections' | 'story'
    line?: LineEdge[]
    color?: string
    animated?: boolean
    duration?: number
    delay?: number
    ease?: string
    filterClass?: string
    scaleX?: number
    translateX?: string | number
    transformOrigin?: string
  }>(),
  {
    preset: 'sections',
    color: 'bg-red-700',
    animated: true,
    duration: 1.4,
    delay: 0.1,
    ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
    filterClass: 'sharp-shadow ss-r-4 ss-b-2 ss-black',
    scaleX: undefined,
    translateX: undefined,
    transformOrigin: 'center center'
  }
)

const resolvedScaleX = computed(() => {
  if (props.scaleX !== undefined) return props.scaleX
  if (props.preset === 'sections') return 1.4
  return 1
})

const resolvedTranslateX = computed(() => {
  if (props.translateX !== undefined) {
    return typeof props.translateX === 'number' ? `${props.translateX}%` : props.translateX
  }
  if (props.preset === 'sections') return '-14%'
  return '0%'
})

const resolvedLine = computed(() => {
  if (props.line) return props.line
  if (props.preset === 'story') return defaultStoryLine
  return defaultSectionsLine
})

const resolvedColor = computed(() => {
  if (props.color.startsWith('fill-')) {
    return props.color.replace('fill-', 'bg-')
  }
  return props.color
})

// Unique animation name per preset/instance to prevent CSS collision
const animName = computed(() => `d-line-anim-${props.preset || 'custom'}`)

// Generate CSS @keyframes for clip-path
const keyframesCss = computed(() => {
  return generateCssPolygonKeyframes(resolvedLine.value)
})

const animKey = ref(0)
const shouldRender = ref(true)

function replay() {
  shouldRender.value = false
  nextTick(() => {
    animKey.value++
    shouldRender.value = true
  })
}

// Slidev slide change listener
let slideCtx: any = null
try {
  slideCtx = useSlideContext()
} catch {}

if (slideCtx) {
  const { $page, $nav } = slideCtx
  watch(
    () => $nav?.value?.currentSlideNo === $page,
    (isActive) => {
      if (isActive) {
        replay()
      }
    }
  )
}

onMounted(() => {
  replay()
})

defineExpose({
  play: replay
})
</script>

<template>
  <div
    class="d-background-line-container pointer-events-none absolute inset-0 z-0 h-full w-full overflow-hidden"
    :class="filterClass"
    aria-hidden="true"
  >
    <!-- Dynamic CSS keyframes for smooth hardware-accelerated clip-path interpolation -->
    <component :is="'style'">
      @keyframes {{ animName }} {
        {{ keyframesCss }}
      }
    </component>

    <div
      v-if="shouldRender"
      :key="animKey"
      class="d-background-line-fill w-full h-full"
      :class="resolvedColor"
      :style="{
        animation: animated
          ? `${animName} ${duration}s ${ease} ${delay}s both`
          : 'none',
        clipPath: `polygon(${animated ? getInitialPolygonPoints(resolvedLine) : getFinalPolygonPoints(resolvedLine)})`,
        transform: [
          resolvedTranslateX !== '0%' ? `translateX(${resolvedTranslateX})` : '',
          resolvedScaleX !== 1 ? `scaleX(${resolvedScaleX})` : ''
        ].filter(Boolean).join(' ') || undefined,
        transformOrigin: transformOrigin
      }"
    />
  </div>
</template>
