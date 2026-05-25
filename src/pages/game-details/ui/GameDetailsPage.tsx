import { Link, useParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { getGameById } from '@/entities/game'
import { ErrorMessage } from '@/shared/ui/ErrorMessage/ErrorMessage'
import { Loader } from '@/shared/ui/Loader/Loader'
import styles from './GameDetailsPage.module.css'

function stripHtml(html: string): string {
  const doc = new DOMParser().parseFromString(html, 'text/html')
  return doc.body.textContent ?? ''
}

export function GameDetailsPage() {
  const { id } = useParams<{ id: string }>()
  const gameId = Number(id)

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['game', gameId],
    queryFn: () => getGameById(gameId),
    enabled: Number.isFinite(gameId) && gameId > 0,
  })

  if (!Number.isFinite(gameId) || gameId <= 0) {
    return <ErrorMessage message="Invalid game id" />
  }

  if (isLoading) {
    return <Loader />
  }

  if (isError) {
    return (
      <ErrorMessage
        message={error instanceof Error ? error.message : 'Failed to load game'}
      />
    )
  }

  if (!data) {
    return <ErrorMessage message="Game not found" />
  }

  const description = data.description_raw
    ? stripHtml(data.description_raw)
    : data.description
      ? stripHtml(data.description)
      : null

  return (
    <main className={styles.page} data-testid="game-details-page">
      <Link to="/" className={styles.back} data-testid="back-to-list">
        Back to list
      </Link>
      <article className={styles.article}>
        {data.background_image && (
          <img
            src={data.background_image}
            alt={data.name}
            className={styles.hero}
          />
        )}
        <div className={styles.body}>
          <h1 className={styles.title}>{data.name}</h1>
          <dl className={styles.meta}>
            {data.released && (
              <>
                <dt>Released</dt>
                <dd>{data.released}</dd>
              </>
            )}
            <dt>Rating</dt>
            <dd>{data.rating.toFixed(1)}</dd>
            {data.metacritic != null && (
              <>
                <dt>Metacritic</dt>
                <dd>{data.metacritic}</dd>
              </>
            )}
            {data.playtime > 0 && (
              <>
                <dt>Playtime</dt>
                <dd>{data.playtime} h</dd>
              </>
            )}
          </dl>
          {data.genres && data.genres.length > 0 && (
            <section className={styles.section}>
              <h2 className={styles.sectionTitle}>Genres</h2>
              <ul className={styles.tags}>
                {data.genres.map((genre) => (
                  <li key={genre.id} className={styles.tag}>
                    {genre.name}
                  </li>
                ))}
              </ul>
            </section>
          )}
          {data.platforms.length > 0 && (
            <section className={styles.section}>
              <h2 className={styles.sectionTitle}>Platforms</h2>
              <ul className={styles.tags}>
                {data.platforms.map((item) => (
                  <li key={item.platform.id} className={styles.tag}>
                    {item.platform.name}
                  </li>
                ))}
              </ul>
            </section>
          )}
          {description && (
            <section className={styles.section}>
              <h2 className={styles.sectionTitle}>About</h2>
              <p className={styles.description}>{description}</p>
            </section>
          )}
          {data.website && (
            <a
              href={data.website}
              target="_blank"
              rel="noreferrer"
              className={styles.website}
              data-testid="game-website"
            >
              Official website
            </a>
          )}
        </div>
      </article>
    </main>
  )
}
