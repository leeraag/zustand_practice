import type { FC } from "react";
import { useCounterStore } from "../store";

const ButtonsContainer: FC = () => {
  const incrementCounter = useCounterStore((state) => state.increment);
  const decrementCounter = useCounterStore((state) => state.decrement);

  return (
    <div className="card">
      <button onClick={incrementCounter}>Увеличить число</button>
      <button onClick={decrementCounter}>Уменьшить число</button>
    </div>
  );
};

export { ButtonsContainer };
