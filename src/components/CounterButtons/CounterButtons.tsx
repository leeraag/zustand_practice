import type { FC } from "react";
import { incrementCount, decrementCount } from "../../store";
import styles from './CounterButtons.module.scss';
import { Button } from "@mui/material";

const CounterButtons: FC = () => {
  return (
    <div className={styles.container}>
      <Button variant="outlined" onClick={incrementCount()}>Увеличить число</Button>
      <Button variant="outlined" onClick={decrementCount()}>Уменьшить число</Button>
    </div>
  );
};

export { CounterButtons };
