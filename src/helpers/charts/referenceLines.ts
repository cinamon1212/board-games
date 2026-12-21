import { defaults, type Plugin } from 'chart.js'

import { COLORS, REFERENCE_LINE_STYLE } from '@/constants'
import { ScoreStats } from '@/types'

export type ReferenceLine = {
  value: number
  label: string
  /** Подпись над линией или под ней: у min — под, чтобы не налезать на avg */
  labelPlacement: 'above' | 'below'
}

const REFERENCE_KEYS = ['max', 'avg', 'min'] as const

const REFERENCE_LABELS: Record<(typeof REFERENCE_KEYS)[number], string> = {
  max: 'макс',
  avg: 'сред',
  min: 'мин',
}

/** Линии max/avg/min для графика с подписью «макс 74 · Андрей» */
export const getReferenceLines = (scoreStats: ScoreStats): ReferenceLine[] =>
  REFERENCE_KEYS.flatMap((key) => {
    const stat = scoreStats[key]
    if (!stat) return []

    const label = stat.name
      ? `${REFERENCE_LABELS[key]} ${stat.score} · ${stat.name}`
      : `${REFERENCE_LABELS[key]} ${stat.score}`

    return [
      {
        value: stat.score,
        label,
        labelPlacement: key === 'min' ? 'below' : 'above',
      },
    ]
  })

/** Плагин Chart.js: пунктирные горизонтальные линии с подписями у правого края */
export const createReferenceLinesPlugin = (
  lines: ReferenceLine[],
): Plugin<'line'> => ({
  id: 'referenceLines',
  beforeDatasetsDraw: (chart) => {
    const { ctx, chartArea, scales } = chart
    // Шкалы y нет, пока у графика нет данных: рисовать линии не от чего
    const yScale = scales.y
    if (!yScale || lines.length === 0) return

    ctx.save()
    ctx.strokeStyle = REFERENCE_LINE_STYLE.lineColor
    ctx.lineWidth = 1
    ctx.setLineDash([...REFERENCE_LINE_STYLE.dash])

    lines.forEach(({ value }) => {
      const y = yScale.getPixelForValue(value)
      ctx.beginPath()
      ctx.moveTo(chartArea.left, y)
      ctx.lineTo(chartArea.right, y)
      ctx.stroke()
    })

    ctx.restore()
  },
  // Подписи рисуются поверх данных, чтобы линии игроков их не перечёркивали
  afterDatasetsDraw: (chart) => {
    const { ctx, chartArea, scales } = chart
    const yScale = scales.y
    if (!yScale || lines.length === 0) return
    const { fontSize, paddingX, paddingY, offset } = REFERENCE_LINE_STYLE

    ctx.save()
    ctx.font = `${fontSize}px ${defaults.font.family}`
    ctx.textAlign = 'right'
    ctx.textBaseline = 'middle'

    lines.forEach(({ value, label, labelPlacement }) => {
      const lineY = yScale.getPixelForValue(value)
      const boxHeight = fontSize + paddingY * 2
      const aboveY = lineY - offset - boxHeight / 2
      const belowY = lineY + offset + boxHeight / 2
      // У края области графика подпись уходит на другую сторону линии, иначе холст её обрежет
      const fitsAbove = aboveY - boxHeight / 2 >= chartArea.top
      const fitsBelow = belowY + boxHeight / 2 <= chartArea.bottom
      const placeAbove =
        labelPlacement === 'above' ? fitsAbove || !fitsBelow : !fitsBelow
      const centerY = placeAbove ? aboveY : belowY
      const textWidth = ctx.measureText(label).width
      const right = chartArea.right - paddingX

      ctx.fillStyle = REFERENCE_LINE_STYLE.labelBackground
      ctx.beginPath()
      ctx.roundRect(
        right - textWidth - paddingX,
        centerY - boxHeight / 2,
        textWidth + paddingX * 2,
        boxHeight,
        6,
      )
      ctx.fill()

      ctx.fillStyle = COLORS.muted
      ctx.fillText(label, right, centerY)
    })

    ctx.restore()
  },
})
