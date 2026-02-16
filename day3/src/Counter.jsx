import { useState } from "react";
import './EventToDo.css'
export default function Counter() {
    const [count, setCount] = useState(0);
    const [age, setAge] = useState(0);
    function handleAgeIncrement(){
        setAge(age + 1);
    }

    function handleAgeDecrement(){
        setAge(age - 1);
    }
    function handleIncrement(){
        setCount(count + 1);
    }

    function handleDecrement(){
        setCount(count - 2);
    }

  return (
    <div className='mainbox'>
      <h1 className="title">Counter</h1>
      <h2>Count : {count}</h2>
      <button onClick={handleIncrement}>+</button>
      <button onClick={handleDecrement}>-</button>
      <h3>Age : {age}</h3>
      <button onClick={handleAgeIncrement}>+</button>
      <button onClick={handleAgeDecrement}>-</button>
    </div>
  );
}
