import type { FC } from "react";
import clsx from "clsx";
import { useMode } from "../../store";
import styles from './PomodoroMode.module.scss';

const PomodoroMode: FC = () => {
  const mode = useMode();

  return (
    <div className={styles.mode}>
      <div className={clsx(
        styles.mode__background,
        mode === 'break' && styles.mode__background_break
      )} />
      <span className={clsx(styles.mode__item, mode === 'work' && styles.mode__item_active)}>
        work
      </span>
      <span className={clsx(styles.mode__item, mode === 'break' && styles.mode__item_active)}>
        break
      </span>
    </div>
  );
};

export { PomodoroMode };
