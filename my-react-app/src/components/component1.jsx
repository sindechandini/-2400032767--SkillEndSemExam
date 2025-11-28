import React, { useState, useEffect, StrictMode } from 'react';
 
import { createRoot } from 'react-dom/client';

function Timer() {
  
  const [count, setCount] = useState(0);
 
  useEffect(() => {
     
    const timeoutId = setTimeout(() => {
       
      setCount((prevCount) => prevCount + 1);
    }, 1000);
 
    return () => clearTimeout(timeoutId);
 
  });

   
  return <h1>I've rendered {count} times!</h1>;
}

 

const container = document.getElementById('root');

if (container) {
   
  createRoot(container).render(
    <StrictMode>
      <Timer />
    </StrictMode>
  );
} else {
  console.error("The root element with ID 'root' was not found in the DOM.");
}