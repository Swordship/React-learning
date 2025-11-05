import { useState } from 'react';

export default function MoveableBox() {
  
  // 1. State is an object
  const [position, setPosition] = useState({ x: 0, y: 0 });

  function moveRight() {
    // 2. Call setPosition with a NEW object
    setPosition({
      ...position,        // Copy the old properties (like 'y')
      x: position.x + 10  // Override the 'x' property
    });
  }

  function moveLeft() {
    setPosition({
      ...position,
      x: position.x - 10
    });
  }

  return (
    <>
      <div 
        style={{
          width: 100,
          height: 100,
          backgroundColor: 'red',
          position: 'relative',
          transform: `translate(${position.x}px, ${position.y}px)`,
          transition: 'transform 0.2s',
        }} 
      />
      <button onClick={moveLeft}>Move Left</button>
      <button onClick={moveRight}>Move Right</button>
      <p>Current Position: x: {position.x}, y: {position.y}</p>
    </>
  );
}