import { Link } from 'react-router-dom'
import type { GameListItem } from '../../model/types'
import styles from './GameCard.module.css'

type GameCardProps = {
  game: GameListItem
}

export function GameCard({ game }: GameCardProps) {
  return (
    <article className={styles.card} data-testid={`game-card-${game.id}`}>
      <div className={styles.imageWrap}>
        {game.background_image ? (
          <img
            src={game.background_image}
            alt={game.name}
            className={styles.image}
            loading="lazy"
          />
        ) : (
          <div className={styles.placeholder}>No image</div>
        )}
      </div>
      <div className={styles.body}>
        <h2 className={styles.title}>{game.name}</h2>
        <dl className={styles.meta}>
          {game.released && (
            <>
              <dt>Released</dt>
              <dd>{game.released}</dd>
            </>
          )}
          <dt>Rating</dt>
          <dd>{game.rating.toFixed(1)}</dd>
          {game.metacritic != null && (
            <>
              <dt>Metacritic</dt>
              <dd>{game.metacritic}</dd>
            </>
          )}
        </dl>
        <Link
          to={`/games/${game.id}`}
          className={styles.link}
          data-testid={`game-card-link-${game.id}`}
        >
          Open details
        </Link>
      </div>
    </article>
  )
}
