export type GameListItem = {
  id: number
  slug: string
  name: string
  released: string | null
  background_image: string | null
  rating: number
  metacritic: number | null
}

export type GamesListResponse = {
  count: number
  next: string | null
  previous: string | null
  results: GameListItem[]
}

export type GamePlatform = {
  platform: {
    id: number
    name: string
    slug: string
  }
}

export type GameGenre = {
  id: number
  name: string
  slug: string
}

export type GameDetails = GameListItem & {
  description_raw?: string
  description?: string
  website: string | null
  playtime: number
  platforms: GamePlatform[]
  genres?: GameGenre[]
}
