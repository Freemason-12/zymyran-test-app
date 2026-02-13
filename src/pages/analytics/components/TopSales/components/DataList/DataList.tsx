import { Card, Flex, type CardProps } from "antd";
import type { FC } from "react";
import styles from './DataList.module.css'

type DataListProps = {
  present?: 'byRevenue' | 'bySold';
  dataTitle?: string;
  descriptionPrefix?: string;
  data: {
    title: string;
    description: string;
    revenue: string | number;
    sold?: string | number;
  }[]
}

export const DataList: FC<DataListProps> = ({ present = 'byRevenue', dataTitle, descriptionPrefix, data }) => {
  const cardStyles: CardProps['styles'] = {
    root: {
      borderRadius: '12px',
      padding: '12px',
      fontFamily: 'Inter Tight',
      fontSize: '12px',
    },
    body: {
      padding: '0px',
    }
  }

  return <Flex vertical gap={8} style={{ overflowY: 'scroll', height: '30rem' }}>
    {data.map((item) => <Card styles={cardStyles}>
      <Flex justify="space-between" style={{ whiteSpace: 'nowrap' }}>
        <div>
          <nav>{item.title}</nav>
          <nav>{descriptionPrefix ? `${descriptionPrefix}: ` : ''}{item.description}</nav>
        </div>
        <div>
          <nav className={styles.dataTitle}>{dataTitle}</nav>
          <nav className={styles[present]}>
            <div>{item.revenue}</div>
            {item.sold && <>
              <div>-</div>
              <div>{item.sold}</div>
            </>}
          </nav>
        </div>
      </Flex>
    </Card>)}
  </Flex>
}
