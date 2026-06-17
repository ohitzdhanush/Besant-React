import { useRef } from "react";

function Uncontrolled() {
  const inputRef = useRef();

  const showData = () => {
    alert(inputRef.current.value);
  };

  return (
    <div>
      <h2>Uncontrolled Component</h2>

      <input
        type="text"
        ref={inputRef}
        placeholder="Enter Name"
      />

      <button onClick={showData}>
        Submit
      </button>
    </div>
  );
}

export default Uncontrolled;