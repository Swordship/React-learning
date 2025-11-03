import { useState } from 'react';
import CounterButton from './CounterButton.jsx';

export default function App() {
  // State has been "lifted" to the parent
  const [count, setCount] = useState(0);

  function handleClick() {
    setCount(count + 1);
  }

  return (
    <div>
      <h1>Counters in Sync</h1>
      <CounterButton count={count} onClick={handleClick} />
      <CounterButton count={count} onClick={handleClick} />
    </div>
  );
}