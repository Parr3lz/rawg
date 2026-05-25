const apiKey = import.meta.env.VITE_RAWG_API_KEY

export function getRawgApiKey(): string {
  if (!apiKey) {
    throw new Error('VITE_RAWG_API_KEY is not defined')
  }
  return apiKey
}
