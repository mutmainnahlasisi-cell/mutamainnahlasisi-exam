import React, { useState } from "react";

const Counter = () => {
  // a. Start at 0
  const [count, setCount] = useState(0);

  // b. Increment by 1
  const increment = () => {
    setCount(count + 1);
  };

  // c. Decrement by 1
  const decrement = () => {
    setCount(count - 1);
  };

  // d. Reset to 0
  const reset = () => {
    setCount(0);
  };

  return (
    <div>
      <h2>Count: {count}</h2>
      <button onClick={increment}>Increment</button>
      <button onClick={decrement}>Decrement</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
};

export default Counter;
