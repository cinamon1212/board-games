import type { ChartData, ChartDataset, ScriptableContext } from 'chart.js'
import { useMemo } from 'react'

import { LINE_STYLE } from '@/constants'
import { ChartDatasets } from '@/types'

/**
 * Цвет линии: один цвет как есть, у команды — горизонтальный градиент.
 * Scriptable-опция Chart.js: считается при отрисовке, когда уже известна chartArea.
 */
const getLineColor =
  (colors: Array<string>) => (context: ScriptableContext<'line'>) => {
    const { ctx, chartArea } = context.chart

    if (colors.length === 1 || !chartArea) return colors[0]

    const gradient = ctx.createLinearGradient(
      chartArea.left,
      0,
      chartArea.right,
      0,
    )

    colors.forEach((color, index) => {
      gradient.addColorStop(index / (colors.length - 1), color)
    })

    return gradient
  }

/** id — ключ линии для react-chartjs-2 (datasetIdKey='id'): имена игроков могут совпадать */
type LineDataset = ChartDataset<'line'> & { id: string }

/**
 * Данные для <Line>: цвета игроков, градиент команд и затемнение всех линий,
 * кроме выделенной (highlightedId).
 */
export const useChartData = (
  gamesForChart: ChartDatasets,
  highlightedId: string | null,
): ChartData<'line'> =>
  useMemo(() => {
    const datasets = gamesForChart.datasets.map(
      ({ id, label, data, color }): LineDataset => {
        const isDimmed = highlightedId !== null && highlightedId !== id
        const isHighlighted = highlightedId === id
        // Цвет всегда функция: при смене функция ↔ строка Chart.js оставлял точкам старый кешированный цвет
        const lineColor = getLineColor(
          isDimmed
            ? [LINE_STYLE.dimmedColor]
            : color.split(',').map((part) => part.trim()),
        )

        return {
          id,
          label,
          data,
          fill: false,
          tension: LINE_STYLE.tension,
          borderWidth: isHighlighted
            ? LINE_STYLE.highlightedBorderWidth
            : LINE_STYLE.borderWidth,
          // У затемнённых линий точки скрыты: выделяется только выбранная линия
          borderColor: lineColor,
          backgroundColor: lineColor,
          pointBackgroundColor: lineColor,
          pointBorderColor: lineColor,
          pointRadius: isDimmed ? 0 : LINE_STYLE.pointRadius,
          pointHoverRadius: isDimmed ? 0 : LINE_STYLE.pointHoverRadius,
          // Выделенная линия рисуется поверх остальных
          order: isHighlighted ? 0 : 1,
        }
      },
    )

    return { labels: gamesForChart.labels, datasets }
  }, [gamesForChart, highlightedId])
