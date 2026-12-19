export type PlayerId = string

/**
 * Профиль игрока, как он хранится в узле `players` в Firebase.
 * Все пять полей (`name`, `color`, `avatar`, `userUid`, `createdAt`)
 * всегда присутствуют в Firebase.
 */
export type PlayerProfile = {
  id: PlayerId
  name: string
  color: string
  avatar: string
  userUid: string | null
  createdAt: number
}

/** Сырая запись игрока из Firebase: id — ключ узла, поэтому в самой записи его нет */
export type FirebasePlayer = Omit<PlayerProfile, 'id'>

export type PlayerList = Array<PlayerProfile>

export type PlayersById = Record<PlayerId, PlayerProfile>
