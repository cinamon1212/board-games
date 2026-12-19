import { PlayerScore, SingleGameResult } from '@/types'

type AnyPlayerScore = PlayerScore<SingleGameResult>

/** Значения результатов партии без служебных полей params/teams */
const getRawScores = (score: AnyPlayerScore): Array<unknown> =>
  Array.isArray(score.teams)
    ? score.teams.map((team) => team.score)
    : Object.entries(score)
        .filter(([key]) => key !== 'params' && key !== 'teams')
        .map(([, value]) => value)

export const isNumber = (value: unknown): value is number =>
  typeof value === 'number' && Number.isFinite(value)

/** Партия булевой игры: у всех участников true/false */
export const isBooleanScore = (
  score: AnyPlayerScore,
): score is PlayerScore<boolean> =>
  getRawScores(score).every((value) => typeof value === 'boolean')

/** Партия числовой игры: у всех участников конечное число */
export const isNumericScore = (
  score: AnyPlayerScore,
): score is PlayerScore<number> => getRawScores(score).every(isNumber)
