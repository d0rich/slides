import { defineAppSetup } from '@slidev/types'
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
  DQuote,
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
import DCharacter from '../components/DCharacter.vue'
import DMask from '../components/DMask.vue'
import DBackgroundLine from '../components/DBackgroundLine.vue'
import DAvatar from '../components/DAvatar.vue'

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
    DAvatar
  }

  for (const [name, component] of Object.entries(components)) {
    if (component) {
      app.component(name, component)
    }
  }
})
