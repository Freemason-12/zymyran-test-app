import { ConfigProvider, Tabs, type ConfigProviderProps, type TabsProps } from "antd";
import type { FC } from "react";
import { TopSales } from "./components/TopSales/TopSales";
import { ForBrands } from "./components/ForBrands/ForBrands";
import { PowerBI } from "./components/PowerBI/PowerBI";
import styles from "./Analytics.module.css";
import { getCssVar } from "../../utils";
import TabPane from "antd/es/tabs/TabPane";

export const Analytics: FC = () => {
  const tabStyles: TabsProps['styles'] = {
    item: { fontFamily: 'Inter' },
    root: { height: 'calc(100% - 24px)' },
    content: { overflowY: 'scroll', height: '75vh' },
  }
  const configTheme: ConfigProviderProps['theme'] = {
    token: {
      colorText: getCssVar('--module-text'),
      fontFamily: 'Inter',
    },
    components: {
      Tabs: {
        itemColor: getCssVar('--module-text-secondary'),
        itemSelectedColor: getCssVar('--module-text'),
      }
    }
  }
  return (
    <div className={styles.analytics}>
      <h1 className={styles.header}>Аналитика</h1>
      <ConfigProvider theme={configTheme}>
        <Tabs className={styles.tabs} defaultActiveKey="1" styles={tabStyles}>
          <TabPane tab="Топ продаж" key="1">
            <TopSales />
          </TabPane>
          <TabPane tab="Для брендов" key="2">
            <ForBrands />
          </TabPane>
          <TabPane tab="Power BI" key="3">
            <PowerBI />
          </TabPane>
        </Tabs>
      </ConfigProvider>
    </div>
  )
}
