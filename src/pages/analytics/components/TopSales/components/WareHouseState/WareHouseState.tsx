import { Button, Card, Flex, type CardProps } from "antd";
import { useRef, type FC, type RefObject } from "react";
import styles from "./WareHouseState.module.css";
import { ArrowLeft2, ArrowRight2 } from "iconsax-reactjs";

export const WareHouseState: FC = () => {
  const cardStyles: CardProps['styles'] = {
    root: {
      borderRadius: '12px',
      padding: '12px',
    },
    body: { padding: '0px' }
  }

  const card1 = useRef(null)
  const card2 = useRef(null)

  const focus = (ref: RefObject<HTMLElement | null>) => {
    ref?.current?.scrollIntoView()
  }
  return <Card styles={cardStyles}>
    <div className={styles.cardContainer}>

      <div className={styles.card} ref={card1}>
        <div className={styles.cardSection}>
          <nav>Склад обработка:</nav>
          <div className={styles.cardData}>
            <nav>0 ₸</nav>
            <nav>0 документов</nav>
          </div>
        </div>
        <div id={styles.card1} className={styles.cardSection}>
          <nav>Склад готово:</nav>
          <div className={styles.cardData}>
            <nav className={styles.readyData}>1 345 222 ₸</nav>
            <nav>5 документов</nav>
          </div>
        </div>
      </div>

      <div className={styles.card} ref={card2}>
        <div className={styles.cardSection}>
          <nav>В ожидании:</nav>
          <div className={styles.cardData}>
            <nav>0 ₸</nav>
            <nav>0 документов</nav>
          </div>
        </div>
        <div className={styles.cardSection}>
          <nav>Касса обработка:</nav>
          <div className={styles.cardData}>
            <nav className={styles.infoData}>0 ₸</nav>
            <nav>5 документов</nav>
          </div>
        </div>
      </div>

    </div>
    <Flex gap={8} className={styles.arrowButtons}>
      <Button
        size="small"
        color="default"
        variant="filled"
        icon={<ArrowLeft2 variant="Bold" size={19} />}
        onClick={() => focus(card1)}
      />
      <Button
        size="small"
        color="default"
        variant="filled"
        icon={<ArrowRight2 variant="Bold" size={19} />}
        onClick={() => focus(card2)}
      />
    </Flex>
  </Card>
}
