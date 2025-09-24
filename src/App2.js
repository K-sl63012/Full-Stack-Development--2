import React, { useState } from 'react';
import './App2.css';

function App2() {
  const[count,setCount] = useState(0);
  const handleClick = () => {
    setCount(count + 1);
  };
  return(
    <div className="App">
      <h1>Counter : {count}</h1>
      <button onClick={handleClick}>Increment</button>

    </div>

  );
}

export default App2;
