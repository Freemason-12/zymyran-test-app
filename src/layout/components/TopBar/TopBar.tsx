import type { FC } from 'react'
import styles from './TopBar.module.css'
import { ConfigProvider, theme, Button, Input } from 'antd'
import { ArrowDown2, HamburgerMenu, Notification, SearchNormal1 } from 'iconsax-reactjs'

export const TopBar: FC = () => {
  return (
    <>
      <ConfigProvider theme={{
        algorithm: theme.darkAlgorithm,
        components: {
          Input: {
            colorTextPlaceholder: "#aab4bc",
            colorTextQuaternary: "#ffffff",
            colorIcon: "#aab4bc",
            algorithm: false,
          }
        }
      }}>
        <div className={styles.top_bar}>
          <Button className={styles.toggle_sidebar} type="text" icon={<HamburgerMenu />} />
          <Input
            className={styles.search_input}
            placeholder="Поиск"
            prefix={<SearchNormal1 />}
          />
          <div className={styles.profile}>
            <Button type="text" icon={<Notification />} />
            <Button
              type="text"
              size="large"
              style={{ padding: '0px' }}
            >
              <div className={styles.profile_dropdown_button_content}>
                <img src="/src/assets/avatar.png" />
                <ArrowDown2 />
              </div>
            </Button>
          </div>
        </div>
      </ConfigProvider>
    </>
  )
}
