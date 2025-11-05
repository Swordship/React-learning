import { useState, useReducer } from 'react';
import { todoReducer } from './todoReducer.js';

let nextId = 0;

export default function TodoList() {
  // 1. Initialize useReducer
  //    - 'todoReducer' is our function from File 1
  //    - '[]' is the initial state (an empty array)
  // 2. useReducer returns:
  //    - 'todos': The current state (just like from useState)
  //    - 'dispatch': The *only* function we need to call
  const [todos, dispatch] = useReducer(todoReducer, []);
  
  const [text, setText] = useState('');

  function handleAddTodo() {
    // 3. Instead of calling 'setTodos([...])',
    //    we "dispatch an action" object.
    dispatch({
      type: 'added',
      id: nextId++,
      text: text,
    });
    setText('');
  }

  function handleRemoveTodo(todoId) {
    // 4. We dispatch a *different* action object.
    dispatch({
      type: 'deleted',
      id: todoId,
    });
  }

  return (
    <>
      <input 
        value={text} 
        onChange={e => setText(e.target.value)} 
      />
      <button onClick={handleAddTodo}>Add</button>
      <ul>
        {todos.map(todo => (
          <li key={todo.id}>
            {todo.text}
            <button onClick={() => handleRemoveTodo(todo.id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}