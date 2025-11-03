import { useState } from 'react';

export default function ToggleMessage() {
  const [isOn, setIsOn] = useState(false);

  function handleClick() {
    setIsOn(!isOn);
  }

  return (
    <div>
      <button onClick={handleClick}>
        { isOn ? 'Turn Off' : 'Turn On' }
      </button>

      {/* Method 1: Ternary Operator */}
      { isOn ? (
        <h2>✅ It's ON!</h2>
      ) : (
        <h2>❌ It's OFF.</h2>
      )}
      { isOn && <p>This only shows when ON.</p> }
    </div>
  );
}