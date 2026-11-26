<script setup lang="ts">
defineProps<{
  class?: string
}>()
</script>

<template>
  <div class="slidev-layout d-intro h-full w-full flex flex-row overflow-hidden font-dialog text-white">
    <!-- Left Polygon Banner with d-bw background -->
    <div class="d-intro__banner flex-none w-[34%] h-full relative flex items-center justify-center p-6">
      <div class="relative z-10 flex flex-col items-center justify-center">
        <slot name="left">
          <div class="w-36 h-36 rounded-full border-4 border-white shadow-2xl flex items-center justify-center bg-black/40 backdrop-blur-sm overflow-hidden">
            <span class="text-6xl font-bold font-serif text-white tracking-widest">d0</span>
          </div>
        </slot>
      </div>
    </div>

    <!-- Right Content Area -->
    <div class="d-intro__content flex-1 h-full flex flex-col justify-center px-12 py-8 overflow-y-auto" :class="$props.class">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.d-intro {
  background: radial-gradient(#22c55e, #15803d);
}

.d-intro__banner {
  background-image: url('/img/bg/d-bw.svg'), radial-gradient(#000, #fff);
  background-size: cover;
  background-position: center;
  clip-path: polygon(0 0, calc(100% - 2.5rem) 0, 100% 100%, 0 100%);
}

:deep(h1) {
  @apply text-5xl font-serif font-bold text-white mb-4 tracking-tight;
  text-shadow: 2px 2px 0px rgba(0, 0, 0, 0.4);
}

:deep(h2) {
  @apply text-2xl font-serif text-green-100 mb-6;
}

:deep(p) {
  @apply text-lg text-white/95 leading-relaxed mb-4;
}
</style>
