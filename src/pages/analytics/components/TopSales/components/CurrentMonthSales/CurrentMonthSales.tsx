import { Card, Progress, type CardProps, type ProgressProps } from "antd";
import type { FC } from "react";
import { getCssVar } from "../../../../../../utils";
import styles from "./CurrentMonthSales.module.css";

export const CurrentMonthSales: FC = () => {
  const cardStyles: CardProps['styles'] = {
    root: {
      background: getCssVar('--layout-background'),
      color: 'white',
      borderRadius: '12px',
      padding: '12px',
      fontFamily: 'Inter Tight',
      fontSize: '12px',
    },
    body: {
      padding: '0px',
    }
  }
  const progressStyles: ProgressProps['styles'] = {
    rail: {
      height: '3px',
      backgroundColor: 'rgba(162, 160, 162, 0.18)',
    }
  }
  return <Card styles={cardStyles}>
    <div className={styles.title}>Продажи за июль</div>
    <div className={styles.revenue}>1 629 619 ₸</div>
    <div className={styles.comparison}>-66% от прошлого месяца</div>
    <div className={styles.progress}>
      <div>План:</div>
      <div className={styles.progressMarkers}>
        <span>0 ₸</span>
        <span>0%</span>
      </div>
    </div>
    <Progress showInfo={false} styles={progressStyles} />
  </Card>
}
