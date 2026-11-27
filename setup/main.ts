import { defineAppSetup } from '@slidev/types'
import { h } from 'vue'
import {
  DBtn,
  DBigBangButton,
  DBigBangButtonAnimation,
  DCard,
  DCardTitle,
  DChip,
  DPagination,
  DStats,
  DAlert,
  DActionsList,
  DActionsFan,
  DWrapFocusHighlight,
  DWrapBackground,
  DWrapShape,
  DAnimationSpinner,
  DAnimationAccordion,
  DAnimationHypnosis,
  DAnimationFloatingLetter
} from '@d0rich/esprit-design'
import { Icon as IconifyIcon } from '@iconify/vue'
import DCharacter from '../components/DCharacter.vue'
import DMask from '../components/DMask.vue'
import DBackgroundLine from '../components/DBackgroundLine.vue'
import DAvatar from '../components/DAvatar.vue'
import DStar from '../components/DStar.vue'
import DQuote from '../components/DQuote.vue'

// Direct Icon component supporting both icon and name props
const Icon = (props: any, { attrs, slots }: any) => {
  return h(
    IconifyIcon,
    {
      icon: props.icon || props.name || attrs.icon || attrs.name,
      ...attrs,
      ...props
    },
    slots
  )
}
Icon.props = ['icon', 'name']

export default defineAppSetup(({ app }) => {
  const components: Record<string, any> = {
    DBtn,
    DBigBangButton,
    DBigBangButtonAnimation,
    DCard,
    DCardTitle,
    DChip,
    DPagination,
    DStats,
    DAlert,
    DQuote,
    DActionsList,
    DActionsFan,
    DWrapFocusHighlight,
    DWrapBackground,
    DWrapShape,
    DAnimationSpinner,
    DAnimationAccordion,
    DAnimationHypnosis,
    DAnimationFloatingLetter,
    DCharacter,
    DMask,
    DBackgroundLine,
    DAvatar,
    DStar,
    Icon
  }

  for (const [name, component] of Object.entries(components)) {
    if (component) {
      app.component(name, component)
    }
  }
  // Register DIcon as alias to avoid collision with unplugin-icons resolver
  app.component('DIcon', Icon)
})
