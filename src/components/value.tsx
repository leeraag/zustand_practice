import type { FC } from "react";
import { useCounterStore } from "../store";

const Value: FC = () => {
  const count = useCounterStore((state) => state.value);

  return <h2>{count}</h2>;
};

export { Value };
