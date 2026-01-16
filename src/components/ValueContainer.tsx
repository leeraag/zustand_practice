import type { FC } from "react";
import { Value } from "./Value";

interface TValueContainerProps {
  count: number;
}

const ValueContainer: FC<TValueContainerProps> = ({ count }) => {
  return (
    <div>
      <h4>Число:</h4>
      <Value count={count} />
    </div>
  );
};

export { ValueContainer };
