'use client'

import React, { useState } from 'react'

import { TableProps, TableSortConfig } from './types'

import {
  SortIcon,
  TableCell,
  TableCellText,
  TableRow,
  TableStyled,
  TableWrapper,
} from './styles'

import { TableData } from '@/types'
import {
  compareTableValues,
  getColorOrGradient,
  getNextSortState,
} from '@/helpers'
import { COLORS, TABLE_COLUMNS, TABLE_SORT_STATES } from '@/constants'

export const Table = ({ tableDataArr }: TableProps) => {
  const { none, asc, desc } = TABLE_SORT_STATES

  const [sortConfig, setSortConfig] = useState<TableSortConfig>({
    key: null,
    direction: none,
  })

  const { direction, key: configKey } = sortConfig

  const handleSort = (key: keyof TableData) => {
    const newDirection = configKey === key ? getNextSortState(direction) : asc

    setSortConfig({ key, direction: newDirection })
  }

  const sortedData =
    direction === none || !configKey
      ? tableDataArr
      : tableDataArr.toSorted((a, b) =>
          compareTableValues(
            a[configKey],
            b[configKey],
            direction === asc ? 'asc' : 'desc',
          ),
        )

  const renderSortIcon = (key: keyof TableData): string => {
    if (configKey !== key) return ''
    if (direction === asc) return '↑'
    if (direction === desc) return '↓'
    return ''
  }

  const headCellStyle = { fontWeight: 400, cursor: 'pointer' }

  return (
    <TableWrapper>
      <TableStyled>
        <thead>
          <TableRow $hoverBgColor={COLORS.surfaceHover}>
            {TABLE_COLUMNS.map(({ field, headerName }) => (
              <TableCell
                key={field}
                as={'th'}
                style={headCellStyle}
                onClick={() => handleSort(field)}
                $bgColor={COLORS.surface}
              >
                {headerName}
                <SortIcon>{renderSortIcon(field)}</SortIcon>
              </TableCell>
            ))}
          </TableRow>
        </thead>
        <tbody>
          {sortedData.map((row) => (
            <TableRow
              key={row.id ?? row.name}
              $hoverBgColor={COLORS.surfaceHover}
            >
              {TABLE_COLUMNS.map(({ field }) => {
                const { color: colorOrGradient, isGradient } =
                  getColorOrGradient(row.color)

                return (
                  <TableCell
                    key={field}
                    $color={field === 'name' ? colorOrGradient : undefined}
                    $isGradient={field === 'name' && isGradient}
                  >
                    <TableCellText
                      $color={field === 'name' ? colorOrGradient : undefined}
                      $isGradient={field === 'name' && isGradient}
                    >
                      {row[field]}
                    </TableCellText>
                  </TableCell>
                )
              })}
            </TableRow>
          ))}
        </tbody>
      </TableStyled>
    </TableWrapper>
  )
}
