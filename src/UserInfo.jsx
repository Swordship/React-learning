import { useContext } from 'react'; // 1. Import 'useContext' hook
import { UserContext } from './UserContext.jsx'; // 2. Import the *same* Context

export default function UserInfo() {
  // 3. "Consume" the data from the teleporter.
  //    React will look up the tree for the nearest
  //    UserContext.Provider and return its 'value'.
  const user = useContext(UserContext);

  return (
    <div>
      <h3>User Info</h3>
      <p>Name: {user.name}</p>
      <p>Email: {user.email}</p>
    </div>
  );
}