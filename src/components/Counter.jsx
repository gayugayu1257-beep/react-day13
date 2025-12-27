import { useCounter } from "../hooks/useCounter";

const Counter = () => {
  const { count, increment, decrement, reset } = useCounter();

  return (
    <>
      <h2>Count: {count}</h2>
      <button onClick={increment}>+</button>
      <button onClick={decrement}>-</button>
      <button onClick={reset}>Reset</button>
    </>
  );
};

export default Counter;
