import React, { useState } from 'react';
import './CounterApp.css';

function CounterApp() {
  const [count, setCount] = useState(0);

  function handleIncrement() {
    setCount(count + 1);
  }

  function handleReset() {
    setCount(0);
  }

  function handleDecrement() {
    setCount(count - 1);
    if (count <= 0) {      
      setCount(0);
      alert("Counter cannot go below zero!");
    }
  }

  return (
    <div className="CounterApp">
      <h2>Counter App</h2>
      <h1 className='count'>{count}</h1>
      <div className="btns-group">
        <button onClick={handleDecrement}>Decrement</button>
        <button onClick={handleReset}>Reset</button>
        <button onClick={handleIncrement}>Increment</button>
      </div>
    </div>
  );
}

export default CounterApp;