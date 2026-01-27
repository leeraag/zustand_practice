import type { FC } from "react";
import { useBreakDuration, useMode, useTimeLeft, useWorkDuration } from "../../store";
import { Box, CircularProgress } from "@mui/material";

const PomodoroTimer: FC = () => {
  const mode = useMode();
  const timeLeft = useTimeLeft();
  const workDuration = useWorkDuration();
  const breakDuration = useBreakDuration();
  const totalDuration = mode === 'work' ? workDuration : breakDuration;
  const progress = ((totalDuration - timeLeft) / totalDuration) * 100;
  const showProgress = 100 - progress;
  const minutesLeft = Math.floor(timeLeft / 60);
  const secondsLeft = timeLeft - minutesLeft * 60;

  return (
    <Box sx={{ position: 'relative', display: 'inline-flex' }}>
      <CircularProgress 
        variant="determinate"
        value={showProgress}
        size={250}
        sx={{
          '& .MuiCircularProgress-circle': {
            strokeLinecap: 'round',
          },
          color: '#2fd9ff',
        }}
      />
      <Box
        sx={{
          top: 0,
          left: 0,
          bottom: 0,
          right: 0,
          position: 'absolute',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <p>{minutesLeft} : {secondsLeft < 10 ? '0' + secondsLeft : secondsLeft}</p>
      </Box>
    </Box>
  );
};

export { PomodoroTimer };
