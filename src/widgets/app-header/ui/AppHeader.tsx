import { Link } from 'react-router-dom'
import styles from './AppHeader.module.css'

export function AppHeader() {
  return (
    <header className={styles.header} data-testid="app-header">
      <Link to="/" className={styles.logo}>
        RAWG Catalog
      </Link>
    </header>
  )
}
