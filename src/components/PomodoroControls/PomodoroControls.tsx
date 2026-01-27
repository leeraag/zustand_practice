import type { FC } from "react";
import { pauseTimer, resetTimer, startTimer, useStatus } from "../../store";
import PlayArrowRoundedIcon from '@mui/icons-material/PlayArrowRounded';
import PauseRoundedIcon from '@mui/icons-material/PauseRounded';
import ReplayRoundedIcon from '@mui/icons-material/ReplayRounded';
import { Button } from "@mui/material";

const PomodoroControls: FC = () => {
  const status = useStatus();
  return (
    <div>
      {(status === 'idle' || status === 'paused') && (
        <Button onClick={startTimer}>
          <PlayArrowRoundedIcon />
        </Button>
      )}

      {status === 'running' && (
        <Button onClick={pauseTimer}>
          <PauseRoundedIcon />
        </Button>
      )}

      {(status === 'running' || status === 'paused') && (
        <Button onClick={resetTimer}>
          <ReplayRoundedIcon />
        </Button>
      )}
    </div>
  );
};

export { PomodoroControls };
