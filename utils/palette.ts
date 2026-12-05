// 図で使う色（style.css の変数と同じ値）
export const P = {
  ink: '#1b1f2a',
  soft: '#5a6172',
  faint: '#9a9486',
  rule: '#d8d3c7',
  pad: '#ece8de',
  paper: '#f7f5f0',
  r: '#d9483b',
  g: '#2f9e6e',
  b: '#2f6fd0',
  amber: '#c98a12',
  purple: '#8a5cc7',
}

// 色を薄くする（alpha は 0〜1）
export function tint(hex: string, alpha: number) {
  const n = parseInt(hex.slice(1), 16)
  const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255
  const mix = (c: number) => Math.round(c * alpha + 255 * (1 - alpha))
  return `rgb(${mix(r)}, ${mix(g)}, ${mix(b)})`
}
