import type { FC } from "react";
import { useCount } from "../../store";

const CounterValue: FC = () => {
  const count = useCount();

  return (
    <div>
      <h4>Число:</h4>
      <h2>{count}</h2>
    </div>
  );
};

export { CounterValue };
