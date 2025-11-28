import React, { useState } from "react";
import { createRoot } from "react-dom/client";

function TastySweets() {
  const [sweet, setSweet] = useState("Kaju");

  return (
    <>
      <h1>My favourite sweet is {sweet}!</h1>
      <button type="button" onClick={() => setSweet("Kalakand")}>
        Change Sweet
      </button>
    </>
  );
}

createRoot(document.getElementById("root")).render(<TastySweets />);