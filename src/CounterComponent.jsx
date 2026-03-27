import { useState } from "react";

export default function Counter({ initalCount = 0 }) {
  const [count, setCount] = useState(initalCount);

  return (
    <div>
      <button onClick={() => setCount(count + 1)}>{count}</button>
    </div>
  );
}
