import "./App.css";
import { ButtonsContainer, Icons, ValueContainer } from './components';
import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  const handleIncrement = () => {
    setCount((count) => count + 1);
  };

  const handleDecrement = () => {
    setCount((count) => count - 1);
  };

  return (
    <>
      <Icons />
      <ValueContainer count={count} />
      <ButtonsContainer
        onIncrement={handleIncrement}
        onDecrement={handleDecrement}
      />
    </>
  );
}

export default App;
