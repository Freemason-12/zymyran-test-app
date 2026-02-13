import { Button, Card, Dropdown, Flex, Progress, type DropdownProps } from "antd";
import { ArrowDown2, ArrowRight2 } from "iconsax-reactjs";
import type { FC } from "react";
import { getCssVar } from "../../../../../../utils";
import styles from './ItemList.module.css';

type ItemListProps = {
  showImage?: boolean;
  showPlan?: boolean;
  showDropdown?: bbolean;
  data: {
    title: string;
    description?: string;
    sold: number;
    revenue: number;
    remaining?: number;
    remaining_cost?: number;
    returns: number;
    expenses: number;
    progress?: number;
  }[]
}

const menuItems: DropdownProps['menu'] = [
  { label: 'Точка 1', value: '1', key: 1 },
  { label: 'Точка 2', value: '2', key: 2 },
  { label: 'Точка 3', value: '3', key: 3 },
]

export const ItemList: FC<ItemListProps> = ({ showImage, showPlan, showDropdown, data }) => {
  return <Flex vertical gap={8} style={{ height: '30rem', overflowY: 'scroll' }}>
    {data.map((item) =>
      <Card>
        <Flex justify="space-between">
          {showImage && <img src="/src/assets/avatar.png" />}
          <div>
            <nav className={styles.title}>{item.title}</nav>
            {item.description && <nav>{item.description}</nav>}
          </div>
          {!showDropdown
            ? <Button variant="filled" icon={<ArrowRight2 variant="Bold" />} />
            : <Dropdown menu={{ items: menuItems }}>
              <Flex gap={4} align="center" className={styles.dropdown}>
                <div>Точки отгрузки</div>
                <div>2</div>
                <Button size="small" type="text" icon={<ArrowDown2 variant="Bold" color={getCssVar('--module-text-secondary')} size={16} />} />
              </Flex>
            </Dropdown>
          }
        </Flex>
        <Flex>
          <div>
            <nav>Продано:</nav>
            <div>
              <nav>{item.revenue} ₸</nav>
              <nav>-</nav>
              <nav>{item.sold} шт</nav>
            </div>
          </div>
          {showPlan && <>
            <div>План: <b>Перевыполнение</b></div>
            <div>{item.revenue} ₸</div>
          </>}
          {item.remaining && <>
            <div>Остаток:</div>
            <div>
              <nav>{item.remaining_cost} ₸</nav>
              <nav>-</nav>
              <nav>{item.remaining} шт</nav>
            </div>
          </>}
          <div>
            <div>Возврат:</div>
            <div>
              <nav>{item.expenses} ₸</nav>
              <nav>-</nav>
              <nav>{item.returns} шт</nav>
            </div>
          </div>
        </Flex>
        {item.progress &&
          <Progress
            percent={item.progress}
            railColor={getCssVar('--data-info')}
          />
        }
      </Card>
    )}
  </Flex>
}
