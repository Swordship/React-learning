import { useState } from 'react';

let nextId = 0; // A simple ID counter

export default function TodoList() {
  // Our state "source of truth": an array of todos
  const [todos, setTodos] = useState([]);
  
  // State for the <input> box
  const [text, setText] = useState('');

  function handleAddTodo() {
    // --- THIS IS THE MAGIC ---
    // 1. We create a new item to add
    const newItem = { id: nextId++, text: text };

    // 2. We call setTodos with a BRAND NEW array
    setTodos([
      ...todos,  // This is the "spread" operator
      newItem
    ]);
    // -------------------------

    // Clear the input box
    setText('');
  }

  return (
    <>
      <input 
        value={text} 
        onChange={e => setText(e.target.value)} 
      />
      <button onClick={handleAddTodo}>
        Add
      </button>

      <ul>
        {/* We use our Lesson 6 skill to render the list! */}
        {todos.map(todo => (
          <li key={todo.id}>
            {todo.text}
          </li>
        ))}
      </ul>
    </>
  );
}