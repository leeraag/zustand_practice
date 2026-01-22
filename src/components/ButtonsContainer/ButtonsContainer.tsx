import type { FC } from "react";
import { incrementCount, decrementCount } from "../../store";
import styles from './ButtonsContainer.module.scss';

const ButtonsContainer: FC = () => {
  return (
    <div className={styles.container}>
      <button onClick={incrementCount()}>Увеличить число</button>
      <button onClick={decrementCount()}>Уменьшить число</button>
    </div>
  );
};

export { ButtonsContainer };
