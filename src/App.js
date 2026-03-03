
import React, { useState } from "react";

// Child Component
function LightSwitch({ isBright, toggleLight }) {
  return (
    <button onClick={toggleLight}>
      {isBright ? "Turn OFF" : "Turn ON"}
    </button>
  );
}

// Parent Component
function Room() {
  const [isBright, setIsBright] = useState(false);

  const toggleLight = () => {
    setIsBright((prev) => !prev);
  };

  return (
    <div>
      <h2>{isBright ? "The room is bright" : "The room is dark"}</h2>
      <LightSwitch isBright={isBright} toggleLight={toggleLight} />
    </div>
  );
}

export default Room;