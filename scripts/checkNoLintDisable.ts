// Отключать правила линтера комментариями в проекте нельзя: нарушение исправляется кодом.
import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'

const DISABLE_DIRECTIVE =
  /(?:oxlint|eslint)-disable|@ts-(?:ignore|nocheck|expect-error)/
const CODE_FILE = /\.(?:[cm]?[jt]sx?)$/

const files = execFileSync(
  'git',
  ['ls-files', '--cached', '--others', '--exclude-standard'],
  {
    encoding: 'utf8',
  },
)
  .split('\n')
  .filter(
    (file) => CODE_FILE.test(file) && file !== 'scripts/checkNoLintDisable.ts',
  )

const violations = files.flatMap((file) => {
  let content: string
  try {
    content = readFileSync(file, 'utf8')
  } catch {
    return []
  }
  return content
    .split('\n')
    .flatMap((line, index) =>
      DISABLE_DIRECTIVE.test(line)
        ? [`${file}:${index + 1}: ${line.trim()}`]
        : [],
    )
})

if (violations.length) {
  console.error('Запрещено отключать проверки комментариями — исправьте код:')
  violations.forEach((violation) => console.error(`  ${violation}`))
  process.exit(1)
}
