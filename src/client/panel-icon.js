// 侧栏面板图标：`sidebar.panellist` 行内的网格字形（沿用旧设置页导航图标的图形）。
// 看板已从 settings.section 迁到中央面板（main + sidebar.panellist），旧的对设置壳
// 做 MutationObserver DOM 补丁的 installDashboardNavIcon 随之删除——panellist 的行
// 图标本来就是注册时声明的组件，不再需要事后替换 SVG。
import { h } from './react.js'

export function PanelIcon(props) {
  // ui-sidebar 的 icon Factory 会传渲染尺寸（不传时按行内 16px 兜底）。
  const size = Number(props && props.size) > 0 ? Number(props.size) : 16
  return h('svg', {
    width: size,
    height: size,
    viewBox: '0 0 16 16',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.4,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
    style: { display: 'block' }
  },
  h('rect', { x: 2.5, y: 2.5, width: 4.5, height: 4.5, rx: 0.6 }),
  h('rect', { x: 9, y: 2.5, width: 4.5, height: 4.5, rx: 0.6 }),
  h('rect', { x: 2.5, y: 9, width: 4.5, height: 4.5, rx: 0.6 }),
  h('rect', { x: 9, y: 9, width: 4.5, height: 4.5, rx: 0.6 }))
}
