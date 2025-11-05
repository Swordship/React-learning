import { useState, useEffect } from 'react';

export default function TitleCounter() {
  const [count, setCount] = useState(0);

  // --- THIS IS THE EFFECT ---
  // 1. This function will run *after* the component renders
  useEffect(() => {
    // 2. This is our "side effect":
    //    It talks to an external system (the browser DOM).
    console.log('Effect is running!');
    document.title = `You clicked ${count} times`;

  }, [count]); // 3. This is the "Dependency Array"
  // --------------------------

  console.log('Component is rendering');

  return (
    <button onClick={() => setCount(count + 1)}>
      Clicked {count} times
    </button>
  );
}