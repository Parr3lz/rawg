import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { GameCard, getGames } from '@/entities/game'
import { ErrorMessage } from '@/shared/ui/ErrorMessage/ErrorMessage'
import { Loader } from '@/shared/ui/Loader/Loader'
import styles from './GamesListContent.module.css'

const PAGE_SIZE = 20

export function GamesListContent() {
  const [page, setPage] = useState(1)

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['games', page],
    queryFn: () => getGames({ page, page_size: PAGE_SIZE }),
  })

  if (isLoading) {
    return <Loader />
  }

  if (isError) {
    return (
      <ErrorMessage
        message={error instanceof Error ? error.message : 'Failed to load games'}
      />
    )
  }

  if (!data?.results.length) {
    return <p className={styles.empty}>No games found</p>
  }

  const totalPages = Math.ceil(data.count / PAGE_SIZE)

  return (
    <div className={styles.content}>
      <p className={styles.count}>
        {data.count.toLocaleString()} games total
      </p>
      <ul className={styles.grid}>
        {data.results.map((game) => (
          <li key={game.id}>
            <GameCard game={game} />
          </li>
        ))}
      </ul>
      <nav className={styles.pagination} aria-label="Pagination">
        <button
          type="button"
          className={styles.pageButton}
          disabled={page <= 1}
          onClick={() => setPage((p) => p - 1)}
          data-testid="pagination-prev"
        >
          Previous
        </button>
        <span className={styles.pageInfo} data-testid="pagination-info">
          Page {page} of {totalPages}
        </span>
        <button
          type="button"
          className={styles.pageButton}
          disabled={!data.next}
          onClick={() => setPage((p) => p + 1)}
          data-testid="pagination-next"
        >
          Next
        </button>
      </nav>
    </div>
  )
}
