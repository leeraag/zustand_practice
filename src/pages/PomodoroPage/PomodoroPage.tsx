import { useEffect, type FC } from 'react';
import { tickTimer, useStatus } from '../../store';
import { PomodoroControls, PomodoroMode, PomodoroTimer } from '../../components';
import styles from './PomodoroPage.module.scss';

const PomodoroPage: FC = () => {
  const status = useStatus();

  useEffect(() => {
    if (status !== 'running') {
      return;
    }
    
    const interval = setInterval(() => {
      tickTimer();
      console.log('tick');
    }, 1000);

    return () => clearInterval(interval);
  }, [status]);


  return (
    <div className={styles.container}>
      <h1>Pomodoro Timer</h1>
      <PomodoroTimer />
      <PomodoroMode />
      <PomodoroControls />
    </div>
  );
};

export { PomodoroPage };