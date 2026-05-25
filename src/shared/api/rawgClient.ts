import { getRawgApiKey } from '@/shared/config/env'

const DEV_PROXY_BASE = '/api/rawg'
const API_BASE = 'https://api.rawg.io/api'

type RawgRequestParams = Record<
  string,
  string | number | boolean | undefined
>

function buildUrl(path: string, params: RawgRequestParams): URL {
  const base = import.meta.env.DEV ? DEV_PROXY_BASE : API_BASE
  const url = new URL(`${base}${path}`, import.meta.env.DEV ? window.location.origin : undefined)

  if (!import.meta.env.DEV) {
    url.searchParams.set('key', getRawgApiKey())
  }

  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined) {
      url.searchParams.set(key, String(value))
    }
  }

  return url
}

export async function rawgFetch<T>(
  path: string,
  params: RawgRequestParams = {},
): Promise<T> {
  if (import.meta.env.DEV) {
    getRawgApiKey()
  }

  const response = await fetch(buildUrl(path, params))

  if (!response.ok) {
    if (response.status === 401) {
      throw new Error(
        'Invalid RAWG API key. Check VITE_RAWG_API_KEY in .env.local and restart the dev server.',
      )
    }
    throw new Error(`RAWG API error: ${response.status}`)
  }

  return response.json() as Promise<T>
}
