import { Card, Flex, type CardProps } from "antd";
import type { FC } from "react";
import styles from "./CashFlowGraph.module.css";
import LineGraph from "./LineGraph";

export const CashFlowGraph: FC = () => {
  const cardStyles: CardProps['styles'] = {
    root: {
      borderRadius: '12px',
      padding: '12px',
      fontFamily: 'Inter Tight',
      fontSize: '12px',
      minWidth: '15rem',
      maxHeight: '25rem',
    },
    body: {
      padding: '0px',
    }
  }
  return <Card styles={cardStyles}>
    <Flex gap={8}>
      <Card className={styles.card} styles={cardStyles}>
        <div className={styles.title}>
          <nav>Текущий месяц:</nav>
          <div className={styles.success} />
        </div>
        <div className={styles.data}>
          <nav>1 711 400 ₸</nav>
          <nav>64 док.</nav>
        </div>
      </Card>

      <Card className={styles.card} styles={cardStyles}>
        <div className={styles.title}>
          <nav>Текущий месяц:</nav>
          <div className={styles.warning} />
        </div>
        <div className={styles.data}>
          <nav>1 711 400 ₸</nav>
          <nav>64 док.</nav>
        </div>
      </Card>

      <Card className={styles.card} styles={cardStyles}>
        <div className={styles.title}>
          <nav>Текущий месяц:</nav>
          <div className={styles.error} />
        </div>
        <div className={styles.data}>
          <nav>1 711 400 ₸</nav>
          <nav>64 док.</nav>
        </div>
      </Card>
    </Flex>

    <LineGraph />

  </Card>
}
