import type { ChartOptions } from 'chart.js'
import { useMemo, useState } from 'react'

import { LINE_OPTIONS } from '@/constants'

/**
 * Выделение линии по клику: клик по линии выделяет её и затемняет остальные,
 * повторный клик по ней или по пустому месту снимает выделение.
 */
export const useChartHighlight = () => {
  const [highlightedId, setHighlightedId] = useState<string | null>(null)

  const options = useMemo<ChartOptions<'line'>>(
    () => ({
      ...LINE_OPTIONS,
      onClick: (_event, elements, chart) => {
        const [element] = elements
        const dataset = element
          ? chart.data.datasets[element.datasetIndex]
          : undefined
        const id =
          dataset && 'id' in dataset && typeof dataset.id === 'string'
            ? dataset.id
            : null

        setHighlightedId((current) => (id === current ? null : id))
      },
    }),
    [],
  )

  return { highlightedId, options }
}
