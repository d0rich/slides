import { defineConfig, presetUno, presetAttributify, presetIcons } from 'unocss'

export default defineConfig({
  presets: [
    presetUno(),
    presetAttributify(),
    presetIcons()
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
