import { useState } from "react";

function Controlled() {
  const [name, setName] = useState("");

  return (
    <div>
      <h2>Controlled Component</h2>

      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter Name"
      />

      <h3>{name}</h3>
    </div>
  );
}

export default Controlled;