import { useEffect, type FC } from 'react';
import { tickTimer, useStatus } from '../../store';
import { PomodoroControls, PomodoroMode, PomodoroTimer } from '../../components';
import { Box } from '@mui/material';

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
    <Box>
      <PomodoroTimer />
      <PomodoroMode />
      <PomodoroControls />
    </Box>
  );
};

export { PomodoroPage };