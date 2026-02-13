import type { FC, ReactElement } from 'react'
import { TopBar } from './components/TopBar/TopBar'
import { SideBar } from './components/SideBar/SideBar'
import styles from './DefaultLayout.module.css';

export const DefaultLayout: FC<{ children: ReactElement }> = ({ children }) => {
  return (
    <>
      <TopBar />
      <div style={{ display: 'flex' }}>
        <SideBar />
        <div className={styles.content} style={{ padding: '12px 24px 28px 24px', width: '100%', overflow: 'scroll' }}>{children}</div>
      </div>
    </>
  )
}
