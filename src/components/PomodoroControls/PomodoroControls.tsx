import type { FC } from "react";
import { pauseTimer, resetTimer, startTimer, useStatus } from "../../store";
import PlayArrowRoundedIcon from '@mui/icons-material/PlayArrow';
import PauseRoundedIcon from '@mui/icons-material/PauseRounded';
import RestartAltRoundedIcon from '@mui/icons-material/RestartAltRounded';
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
          <RestartAltRoundedIcon />
        </Button>
      )}
    </div>
  );
};

export { PomodoroControls };
