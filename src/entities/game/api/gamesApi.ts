import { rawgFetch } from '@/shared/api/rawgClient'
import type { GameDetails, GamesListResponse } from '../model/types'

export type GetGamesParams = {
  page?: number
  page_size?: number
  ordering?: string
}

export function getGames(params: GetGamesParams = {}) {
  return rawgFetch<GamesListResponse>('/games', {
    page: params.page ?? 1,
    page_size: params.page_size ?? 20,
    ordering: params.ordering ?? '-rating',
  })
}

export function getGameById(id: number) {
  return rawgFetch<GameDetails>(`/games/${id}`)
}
