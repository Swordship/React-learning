import { useState } from 'react';

export default function NameForm() {
  
  // 1. STATE: We only store the "source of truth".
  // What the user *actually* typed.
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');

  // 2. HANDLERS: These update the source of truth.
  function handleFirstNameChange(e) {
    setFirstName(e.target.value);
  }

  function handleLastNameChange(e) {
    setLastName(e.target.value);
  }

  // 3. DERIVED VALUE: We calculate this *during* the render.
  // It's not state! It's just a variable.
  // It will always be up-to-date because this function
  // re-runs every time the state (firstName or lastName) changes.
  const fullName = firstName + ' ' + lastName;

  return (
    <>
      <h2>Let's sign you up!</h2>
      <label>
        First name:
        <input value={firstName} onChange={handleFirstNameChange} />
      </label>
      <br />
      <label>
        Last name:
        <input value={lastName} onChange={handleLastNameChange} />
      </label>
      
      <p>
        {/* We just use our derived variable here */}
        Your full name is: <strong>{fullName}</strong>
      </p>
    </>
  );
}