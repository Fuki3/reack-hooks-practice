import { useCounter } from "../hooks/useCounter.js";

export const Counter = () => {
  const { count, reset, decrement, increment } = useCounter();
  return (
    <>
      <p>Count: {count}</p>
      <button onClick={() => increment()}>+1</button>
      <button onClick={() => decrement()}>-1</button>
      <button onClick={() => reset()}>Reset</button>
    </>
  );
};
