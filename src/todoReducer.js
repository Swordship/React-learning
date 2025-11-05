// This is the "reducer function." It's just a pure
// JavaScript function. It takes the current state (todos)
// and an "action" object, and returns the *next* state.

export function todoReducer(todos, action) {
  // 'action.type' is a string describing *what* to do.
  switch (action.type) {
    
    // Case 1: Add a new todo
    case 'added': {
      return [
        ...todos, // The new state array
        {
          id: action.id,
          text: action.text,
          done: false,
        },
      ];
    }
    
    // Case 2: Remove a todo
    case 'deleted': {
      return todos.filter(t => t.id !== action.id);
    }
    
    // Default case: If no action matches,
    // just return the state unchanged.
    default: {
      throw new Error('Unknown action: ' + action.type);
    }
  }
}