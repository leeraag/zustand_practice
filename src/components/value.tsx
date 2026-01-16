import type { FC } from "react";

type TValueProps = {
  count: number;
};

const Value: FC<TValueProps> = ({ count }) => {
  return <h2>{count}</h2>;
};

export { Value };
