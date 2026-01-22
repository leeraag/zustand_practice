import type { FC } from "react";
import clsx from "clsx";
import reactLogo from '../../assets/react.svg';
import viteLogo from "/vite.svg";
import styles from './Logos.module.scss';

const Logos: FC = () => {
  return (
    <div>
      <a href="https://vite.dev" target="_blank">
        <img src={viteLogo} className={styles.logo} alt="Vite logo" />
      </a>
      <a href="https://react.dev" target="_blank">
        <img src={reactLogo} className={clsx(styles.logo, styles.react)} alt="React logo" />
      </a>
    </div>
  );
};

export { Logos };
