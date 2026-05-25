import { createBrowserRouter, Outlet } from 'react-router-dom'
import { GameDetailsPage } from '@/pages/game-details/ui/GameDetailsPage'
import { GamesListPage } from '@/pages/games-list/ui/GamesListPage'
import { AppHeader } from '@/widgets/app-header'
import styles from '../styles/layout.module.css'

function RootLayout() {
  return (
    <div className={styles.layout}>
      <AppHeader />
      <Outlet />
    </div>
  )
}

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      {
        path: '/',
        element: <GamesListPage />,
      },
      {
        path: '/games/:id',
        element: <GameDetailsPage />,
      },
    ],
  },
])
