import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';

function MyName() {
  const [name, setName] = useState("");

  function NameChange(e) {
    setName(e.target.value);
  }

  function NameSubmit(e) {
    e.preventDefault();
    alert(name);
  }

  return (
    <form onSubmit={NameSubmit}>
      <label>
        Enter your name:
        <input 
          type="text"
          value={name}
          onChange={NameChange}
        />
      </label>
      <input type="submit" value="Submit" />
    </form>
  );
}

createRoot(document.getElementById('root')).render(<MyName />);
