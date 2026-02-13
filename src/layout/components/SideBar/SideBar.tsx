import type { FC } from 'react'
import styles from './Sidebar.module.css'
import { Button, ConfigProvider, Dropdown, Space, theme } from 'antd'
import { ArrowDown2, Calculator, Home2, House2, Note, PresentionChart, Profile2User, TaskSquare, UserOctagon } from 'iconsax-reactjs'

export const SideBar: FC = () => {
  const iconColor = '#a19fa1'
  const entryStyle = {
    fontFamily: 'Inter',
    borderRadius: 0,
    paddingContentHorizontal: 8,
    borderWidth: 0,
  }

  const items = [
    { label: 'Оборудование', value: 'a', key: 1 },
    { label: 'Стройматериалы', value: 'a', key: 2 },
    { label: 'Другие вещи', value: 'a', key: 3 }
  ]

  return (
    <ConfigProvider theme={{
      algorithm: theme.darkAlgorithm,
      components: {
        Button: {
          ...entryStyle,
        },
        Dropdown: {
          ...entryStyle,
          colorBorder: 'transparent',
          colorBgBase: 'rgba(0,0,0,0)',
        }
      }
    }}>
      <div className={styles.sidebar}>
        <Button type="text" icon={<Home2 color={iconColor} />}>Главная</Button>
        <Button type="text" icon={<UserOctagon color={iconColor} />}>CRM</Button>
        <Button type="text" icon={<TaskSquare color={iconColor} />}>Менеджер задач</Button>
        <Space.Compact>
          <Button type="text" style={{ flex: 1 }} icon={<House2 color={iconColor} />}>
            Склад
          </Button>
          <Dropdown trigger={['click']}
            placement='bottomRight'
            menu={{ items }}
          >
            <Button style={{ justifyContent: 'center' }} type="text" icon={
              <ArrowDown2 color={iconColor} />
            } />
          </Dropdown>
        </Space.Compact>
        <Button type="text" icon={<Profile2User color={iconColor} />}>Организация</Button>
        <Button type="text" icon={<Calculator color={iconColor} />}>Бухгалтерия</Button>
        <Button type="text" icon={<PresentionChart color={iconColor} />}>Аналитика</Button>
        <Space.Compact>
          <Button type="text" style={{ flex: 1 }} icon={<Note color={iconColor} />}>
            Отчеты
          </Button>
          <Dropdown trigger={['click']}
            placement='bottomRight'
            menu={{ items }}
          >
            <Button style={{ justifyContent: 'center' }} type="text" icon={
              <ArrowDown2 color={iconColor} />
            } />
          </Dropdown>
        </Space.Compact>
      </div>
    </ConfigProvider>
  )
}
