import { useState, useEffect } from 'react';

export default function UserDataFetcher() {
  // 1. Set up our three states
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true); // Start in a loading state
  const [error, setError] = useState(null);

  // 2. The effect to run once on mount
  useEffect(() => {
    
    // We define an async function *inside* the effect
    // so we can use await
    async function fetchData() {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users/1');
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const jsonData = await response.json();
        setData(jsonData); // 3. Set data on success

      } catch (e) {
        setError(e); // 4. Set error on failure

      } finally {
        setLoading(false); // 5. Stop loading in all cases
      }
    }

    fetchData(); // Call the async function
    
  }, []); // 6. THE KEY: The empty array means "run this only once"

  // 7. Render our UI based on the state
  if (loading) {
    return <p>Loading...</p>;
  }

  if (error) {
    return <p>Error fetching data: {error.message}</p>;
  }

  if (data) {
    return (
      <div>
        <h2>User Data</h2>
        <p><strong>Name:</strong> {data.name}</p>
        <p><strong>Email:</strong> {data.email}</p>
        <p><strong>Phone:</strong> {data.phone}</p>
      </div>
    );
  }

  // This just in case (shouldn't really happen)
  return <p>No data.</p>;
}