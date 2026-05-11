import { useState } from "react";

export const useCounter = () => {
  const [count, setCount] = useState(0);
  const reset = () => setCount(0);
  const increment = () => setCount((currentCount) => currentCount + 1);
  const decrement = () =>
    setCount((currentCount) => (currentCount > 0 ? currentCount - 1 : 0));
  return { count, reset, decrement, increment };
};
