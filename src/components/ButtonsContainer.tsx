import type { FC } from "react";

interface TButtonsContainerProps {
  onIncrement: () => void;
  onDecrement: () => void;
}

const ButtonsContainer: FC<TButtonsContainerProps> = ({ onIncrement, onDecrement }) => {
  return (
    <div className="card">
      <button onClick={onIncrement}>Увеличить число</button>
      <button onClick={onDecrement}>Уменьшить число</button>
    </div>
  );
};

export { ButtonsContainer };
