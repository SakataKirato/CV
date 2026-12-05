import { defineMermaidSetup } from '@slidev/types'

// Mermaidの配色をスライドのテーマに合わせる
export default defineMermaidSetup(() => ({
  theme: 'base',
  themeVariables: {
    fontFamily: 'Inter, Noto Sans JP, sans-serif',
    primaryColor: '#ffffff',
    primaryBorderColor: '#2f6fd0',
    primaryTextColor: '#1b1f2a',
    lineColor: '#5a6172',
  },
}))
