import React,{ useState, useEffect } from 'react';
import './index.css';

const Hooks = () => {
    const [count, setCount] = useState(0);
    const [name, setName] = useState("");
    const[theme, setTheme] = useState("light");

    function handleIncrease() {
        setCount(count + 1);
    }
    function handleDecrease() {
        setCount(count - 1);
    }
    function handleChange(event) {
        setName(event.target.value);
    }
    function darkMode  () {
        if(document.body.style.backgroundColor == "white") {
            document.body.style.backgroundColor = "black";
            document.body.style.backgroundColor = "white";
        } else {
            document.body.style.backgroundColor = "white";
            document.body.style.color = "black";
        }
    }
  return(
    <div className='container'>
      <h1>Hello, {name}!</h1>
      <p>Count: {count}</p>
      <button onClick={handleIncrease}>Increase</button>
      <button onClick={handleDecrease}>Decrease</button>
      <input type="text" value={name} onChange={handleChange} />
      <button onClick={darkMode}>Toggle Theme</button>
    </div>
  )
}
export default Hooks;