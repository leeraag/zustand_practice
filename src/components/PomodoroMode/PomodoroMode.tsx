import type { FC } from "react";
import { useMode } from "../../store";

const PomodoroMode: FC = () => {
  const mode = useMode();

  return (
    <div>
      {mode === 'work' ? <p>work</p> : <p>break</p>}
    </div>
  );
};

export { PomodoroMode };
