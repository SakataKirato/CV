// 図のアニメーションの段階を、スライドのクリック（キーボードの → / ←）に合わせる
// スライドの frontmatter に clicks: last を書くこと。印刷・一覧などでは最後の状態を表示する
import { computed, unref } from 'vue'
import { useSlideContext } from '@slidev/client'

export function useClickStep(last: number) {
  const { $clicks, $renderContext } = useSlideContext()
  const live = computed(() => ['slide', 'presenter'].includes(unref($renderContext) as string))
  return computed(() => (live.value ? Math.min(Math.max(unref($clicks), 0), last) : last))
}
