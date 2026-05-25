import { GamesListContent } from './GamesListContent/GamesListContent'
import styles from './GamesListPage.module.css'

export function GamesListPage() {
  return (
    <main className={styles.page} data-testid="games-list-page">
      <h1 className={styles.title}>Games</h1>
      <GamesListContent />
    </main>
  )
}
