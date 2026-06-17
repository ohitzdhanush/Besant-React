import React from 'react';
import Child from './Child';

function App() {
  const darkMode = () => {
    document.body.style.backgroundColor = 'black';
    document.body.style.color = 'white';
  };

  return (
    <div>
      <Child
        name="Grace"
        place="Tamil Nadu"
        dark={darkMode}
      />
    </div>
  );
}

export default App;