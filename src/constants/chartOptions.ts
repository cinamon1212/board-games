import { ChartOptions } from 'chart.js'

export const LINE_OPTIONS: ChartOptions<'line'> = {
  responsive: true,
  maintainAspectRatio: false,
  interaction: {
    mode: 'nearest',
    intersect: false,
  },
  animation: {
    duration: 300,
  },
  plugins: {
    legend: {
      display: false,
    },
    tooltip: {
      animation: {
        duration: 100,
        delay: 0,
      },
      enabled: true,
    },
  },
}

/** Оформление линий графика числовых игр */
export const LINE_STYLE = {
  tension: 0.3,
  pointRadius: 4,
  pointHoverRadius: 6,
  borderWidth: 3,
  highlightedBorderWidth: 5,
  /** Цвет остальных линий, пока одна выделена кликом */
  dimmedColor: 'rgba(105, 105, 105, 0.25)',
} as const

export const BAR_OPTIONS: ChartOptions<'bar'> = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: false,
    },
    // title: {
    //   display: true,
    //   text: 'Винрейт Игроков',
    //   font: {
    //     size: 18,
    //     weight: 'bold',
    //   },
    //   color: '#696969',
    //   align: 'center',
    //   padding: {
    //     top: 0,
    //     bottom: 64,
    //   },
    // },
  },
}
