import { useState } from 'react';
import { UserContext } from './UserContext.jsx'; // 1. Import the Context
import Page from './Page.jsx';

export default function App() {
  // This is the data we want to "teleport"
  const [user] = useState({ name: 'Alice', email: 'alice@example.com' });

  return (
    // 2. Wrap the child components in the Context.Provider
    //    The 'value' prop is the data any child can now access.
    <UserContext.Provider value={user}>
      <div>
        <h1>My App</h1>
        <Page />
      </div>
    </UserContext.Provider>
  );
}