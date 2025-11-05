import UserInfo from './UserInfo.jsx';

// This component is "dumb." It doesn't know
// or care about the 'user'.
export default function Page() {
  return (
    <div>
      <h2>This is the Page</h2>
      <UserInfo />
    </div>
  );
}