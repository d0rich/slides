import {
  type LineEdge,
  type Coords,
  generatePolygonLineKeyframes,
  generatePolygonPointsKeyframes,
  createLineFromArray
} from '@d0rich/esprit-design'

export {
  type LineEdge,
  type Coords,
  generatePolygonLineKeyframes,
  generatePolygonPointsKeyframes,
  createLineFromArray
}

/**
 * Nikolai Dorofeev's original sections line from d0rich.me
 */
export const defaultSectionsLineArray: number[][][] = [
  [[10, 0], [13, 0]],
  [[87, 4], [90, 1]],
  [[83, 16], [87, 10]],
  [[97, 6], [94, 7]],
  [[43, 8], [50, 9]],
  [[45, 67], [57, 49]],
  [[90, 40], [85, 38]],
  [[83, 23], [72, 14]],
  [[95, 28], [98, 25]],
  [[97, 93], [99, 99]],
  [[40, 76], [30, 75]],
  [[80, 60], [95, 50]],
  [[50, 100], [75, 100]]
]

/**
 * Nikolai Dorofeev's sections bottom-part line, scaled to fullscreen (0-100% bounds)
 */
export const defaultSectionsBottomLineArray: number[][][] = [
  [[21.43, 61.63], [38.57, 40.7]],
  [[85.71, 30.23], [78.57, 27.91]],
  [[75.71, 10.47], [60, 0]],
  [[92.86, 16.28], [97.14, 12.79]],
  [[95.71, 91.86], [98.57, 98.84]],
  [[14.29, 72.09], [0, 70.93]],
  [[71.43, 53.49], [92.86, 41.86]],
  [[28.57, 100], [64.29, 100]]
]

/**
 * Nikolai Dorofeev's original story progress line from d0rich.me
 */
export const defaultStoryLineArray: number[][][] = [
  [[2, 0], [7, 0]],
  [[3, 10], [9, 13]],
  [[1, 20], [7, 20]],
  [[2, 30], [7, 30]],
  [[0, 36], [6, 40]],
  [[3, 47], [8, 50]],
  [[1, 64], [6, 60]],
  [[4, 70], [9, 73]],
  [[2, 80], [6, 85]],
  [[3, 92], [8, 90]],
  [[0, 100], [7, 100]]
]

export const defaultSectionsLine: LineEdge[] = createLineFromArray(defaultSectionsLineArray)
export const defaultSectionsBottomLine: LineEdge[] = createLineFromArray(defaultSectionsBottomLineArray)
export const defaultStoryLine: LineEdge[] = createLineFromArray(defaultStoryLineArray)

/**
 * Converts an array of Coords to a space-separated SVG points string.
 */
export function generatePolygonPoints(polygon: Coords[]): string {
  return polygon.map((point) => `${point.x} ${point.y}`).join(' ')
}

/**
 * Returns the final SVG polygon points string for a given LineEdge array.
 */
export function getFinalPolygonPoints(line: LineEdge[]): string {
  const finalState = generatePolygonLineKeyframes(line).at(-1)
  if (!finalState) return ''
  return finalState.map((p) => `${p.x}% ${p.y}%`).join(', ')
}

/**
 * Returns the initial (0%) collapsed SVG polygon points string for a given LineEdge array.
 */
export function getInitialPolygonPoints(line: LineEdge[]): string {
  const initialState = generatePolygonLineKeyframes(line).at(0)
  if (!initialState) return ''
  return initialState.map((p) => `${p.x}% ${p.y}%`).join(', ')
}

/**
 * Generates CSS @keyframes rules for clip-path polygon animation.
 */
export function generateCssPolygonKeyframes(line: LineEdge[]): string {
  const kfs = generatePolygonLineKeyframes(line)
  return kfs
    .map((step, i) => {
      const pct = ((i / (kfs.length - 1)) * 100).toFixed(1)
      const pts = step.map((p) => `${p.x}% ${p.y}%`).join(', ')
      return `${pct}% { clip-path: polygon(${pts}); }`
    })
    .join('\n')
}
