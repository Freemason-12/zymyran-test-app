import type { FC } from 'react'
import { DefaultLayout } from './layout/DefaultLayout.tsx'
import './App.css'
import { Analytics } from './pages/analytics/Analytics.tsx'

const App: FC = () => {

  return (
    <DefaultLayout>
      <Analytics />
    </DefaultLayout>
  )
}

export default App
