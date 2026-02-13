import { Card, Collapse, Flex, Tabs, type CardProps, type CollapseProps, type TabsProps } from "antd";
import { useMemo, type FC } from "react";
import styles from './TopSales.module.css';
import { CurrentMonthSales } from "./components/CurrentMonthSales/CurrentMonthSales";
import { WareHouseState } from "./components/WareHouseState/WareHouseState";
import { CashFlowGraph } from "./components/CashFlowGraph/CashFlowGraph";
import { DataList } from "./components/DataList/DataList";
import { categories, channels, cities, clients, managers, products } from "../../../../api";
import { ItemList } from "./components/ItemList/ItemList";
import { ArrowDown2, ArrowUp2 } from "iconsax-reactjs";

export const TopSales: FC = () => {
  const clientsAndCities: TabsProps['items'] = [
    {
      label: 'Топ городов',
      key: 'top_cities',
      children: <DataList
        dataTitle="Куплено на:"
        descriptionPrefix="Покупателей"
        data={
          cities.map((city) => ({
            title: city.name,
            description: `${city.buyers}`,
            revenue: `${city.revenue} ₸`,
            sold: `${city.sold} шт`,
          })
          )}
      />
    },
    {
      label: 'Топ клентов',
      key: 'top_clients',
      children: <DataList
        dataTitle="Куплено на:"
        data={
          clients.map((client) => ({
            title: client.full_name,
            description: client.phone_number,
            revenue: `${client.revenue} ₸`,
          })
          )}
      />
    }
  ]

  const productsAndCategories: TabsProps['items'] = [
    {
      label: 'Топ товаров',
      key: 'top_products',
      children: <ItemList
        data={products.map((product) => ({
          title: product.title,
          description: product.id,
          sold: product.sold,
          revenue: product.revenue,
          remaining: product.remaining,
          remaining_cost: product.remaining_cost,
          returns: product.returns,
          expenses: product.expenses,
        }))}
      />
    },
    {
      label: 'Топ категорий',
      key: 'top_categories',
      children: <ItemList
        data={categories.map((category) => ({
          title: category.title,
          description: category.description,
          sold: category.sold,
          revenue: category.revenue,
          returns: category.returns,
          expenses: category.expenses,
        }))}
      />
    },
    {
      label: 'Топ возвратов',
      key: 'top_returns',
      children: <ItemList
        data={products.map((product) => ({
          title: product.title,
          description: product.id,
          sold: product.sold,
          revenue: product.revenue,
          remaining: product.remaining,
          remaining_cost: product.remaining_cost,
          returns: product.returns,
          expenses: product.expenses,
        }))}
      />
    },
  ]

  const cardStyles: CardProps['styles'] = {
    root: {
      borderRadius: '12px',
      padding: '0px 12px',
      fontFamily: 'Inter Tight',
      fontSize: '12px',
    },
    body: {
      padding: '0px',
    }
  }

  const cityChannels = useMemo(() => {
    const cities = new Set<string>()
    for (const i of channels) cities.add(i.city)
    const ret: Record<string, typeof channels> = {}
    for (const i of cities) ret[i] = channels.filter((c) => c.city === i)
    return ret
  })

  const cityCollapseItems: CollapseProps['items'] = [
    {
      label: <Flex justify="space-between">
        <div className={styles.header}>Алматы</div>
        <div>{cityChannels['Алматы'].length} кан.</div>
      </Flex>,
      key: 'almaty',
      children:
        <ItemList showDropdown showPlan data={cityChannels['Алматы'].map((ch) => ({
          title: ch.title,
          sold: ch.sold,
          revenue: ch.revenue,
          returns: ch.returns,
          expenses: ch.expenses,
        }))}
        />
    },
    {
      label: <Flex justify="space-between">
        <div className={styles.header}>Астана</div>
        <div>{cityChannels['Астана'].length} кан.</div>
      </Flex>,
      key: 'astana',
      children:
        <ItemList showDropdown showPlan data={cityChannels['Астана'].map((ch) => ({
          title: ch.title,
          sold: ch.sold,
          revenue: ch.revenue,
          returns: ch.returns,
          expenses: ch.expenses,
        }))}
        />
    },
    {
      label: <Flex justify="space-between">
        <div className={styles.header}>Шымкент</div>
        <div>{cityChannels['Шымкент'].length} кан.</div>
      </Flex>,
      key: 'shymkent',
      children:
        <ItemList showDropdown showPlan data={cityChannels['Шымкент'].map((ch) => ({
          title: ch.title,
          sold: ch.sold,
          revenue: ch.revenue,
          returns: ch.returns,
          expenses: ch.expenses,
        }))}
        />
    }
  ]

  const collapseStyles: CollapseProps['styles'] = {
    root: { border: '0px', background: 'transparent' },
    header: { borderBottom: '0px' }
  }

  const channelsAndManagers: TabsProps['items'] = [
    {
      label: 'Топ каналов',
      key: 'top_channels',
      children: <Collapse
        styles={collapseStyles}
        expandIcon={(props) => {
          if (props.isActive)
            return (
              <Flex vertical>
                <ArrowDown2 size={12} />
                <ArrowUp2 size={12} />
              </Flex>)
          return (
            <Flex vertical>
              <ArrowUp2 size={12} />
              <ArrowDown2 size={12} />
            </Flex>)
        }}
        items={cityCollapseItems}
        style={{ minWidth: '30rem' }}
      />
    },
    {
      label: 'Топ менеджеров',
      key: 'top_managers',
      children:
        <ItemList
          showImage
          data={managers.map((m) => ({
            title: `${m.name} ${m.surname}`,
            description: m.bank,
            revenue: m.revenue,
            sold: m.sold,
            expenses: m.expenses,
            returns: m.returns,
            progress: m.progress,
          }))}
        />
    }
  ]

  return <div className={styles.page}>
    <table className={`${styles.table}`}>
      <tbody>
        <tr>
          <td className={styles.leftSide}>
            <CurrentMonthSales />
          </td>
          <td rowSpan={2} colSpan={3}>
            <CashFlowGraph />
          </td>
        </tr>
        <tr>
          <td className={styles.leftSide}>
            <WareHouseState />
          </td>
        </tr>
      </tbody>
    </table>
    <table className={styles.table}>
      <tbody>
        <tr>
          <td style={{ width: '30%' }}>
            <Card styles={cardStyles}>
              <Tabs items={channelsAndManagers} />
            </Card>
          </td>
          <td style={{ width: '30%' }}>
            <Card styles={cardStyles}>
              <Tabs items={productsAndCategories} />
            </Card>
          </td>
          <td style={{ width: '30%' }}>
            <Card styles={cardStyles}>
              <Tabs items={clientsAndCities} />
            </Card>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
}
