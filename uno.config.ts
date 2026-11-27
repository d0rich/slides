import { defineConfig, presetUno, presetAttributify, presetIcons } from 'unocss'

export default defineConfig({
  presets: [
    presetUno(),
    presetAttributify(),
    presetIcons()
  ],
  safelist: [
    'bg-black',
    'bg-white',
    'bg-neutral-100',
    'bg-neutral-200',
    'bg-neutral-300',
    'bg-neutral-400',
    'bg-neutral-700',
    'bg-neutral-800',
    'bg-neutral-900',
    'bg-neutral-950',
    'fill-black',
    'fill-white',
    'fill-neutral-200',
    'fill-neutral-300',
    'fill-neutral-700',
    'fill-neutral-800',
    'fill-neutral-900'
  ],
  theme: {
    fontFamily: {
      dialog: 'Arsenal, "Noto Color Emoji", "Segoe UI", "San Francisco", Roboto, Arial, sans-serif',
      sans: 'Roboto, "Noto Color Emoji", sans-serif',
      serif: '"Roboto Slab", "Noto Color Emoji", serif',
      mono: '"JetBrains Mono", "Noto Color Emoji", monospace'
    }
  }
})
