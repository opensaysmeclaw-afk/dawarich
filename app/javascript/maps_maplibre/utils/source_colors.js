/**
 * Consistent source color mapping for the map.
 * Used for both the Data Sources checkboxes (legend dots) and point rendering.
 *
 * New/unknown sources automatically get a deterministic pleasant color.
 */

const KNOWN_SOURCE_COLORS = {
  owntracks: '#3b82f6',   // blue - phone app (common)
  overland: '#10b981',    // green - Overland app
  import: '#f59e0b',      // amber - file imports (Google Timeline, GPX, etc.)
  google: '#ea580c',      // orange - specifically Google Takeout
  api: '#8b5cf6',         // violet - direct API / manual
  traccar: '#ef4444',     // red - Traccar
}

/**
 * Get a consistent color for a source name.
 * @param {string|null|undefined} source
 * @returns {string} hex or hsl color
 */
export function getSourceColor(source) {
  if (!source) return '#6b7280' // gray for null/unknown

  const key = String(source).toLowerCase().trim()
  if (KNOWN_SOURCE_COLORS[key]) {
    return KNOWN_SOURCE_COLORS[key]
  }

  // Deterministic color for any other source using hash
  let hash = 0
  for (let i = 0; i < key.length; i++) {
    hash = key.charCodeAt(i) + ((hash << 5) - hash)
  }
  const hue = Math.abs(hash) % 360
  return `hsl(${hue}, 65%, 55%)`
}

/**
 * Build a MapLibre 'match' expression for circle-color based on source.
 * Falls back to gray for unknown sources.
 */
export function getSourceColorExpression() {
  const expr = ['match', ['get', 'source']]

  Object.entries(KNOWN_SOURCE_COLORS).forEach(([src, color]) => {
    expr.push(src)
    expr.push(color)
  })

  // default
  expr.push('#6b7280')
  return expr
}

export const SOURCE_COLORS = { ...KNOWN_SOURCE_COLORS }
