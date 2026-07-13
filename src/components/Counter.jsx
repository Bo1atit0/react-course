import { useState } from "react";

const Counter = () => {
  const [counter, setCounter] = useState(0);
  const [countArray, setCountArray] = useState([])

  return (
    <>
      <h1>Counter: {countArray.toString()}</h1>
      <div>
        <button 
        onClick={() => {
          // setCounter((prevCounter) => prevCounter + 1 )
         setCountArray((prevCountArray) => [ ...prevCountArray, "+1"] )
        }}>Increment</button>
        <button 
        onClick={ () => {
          // setCounter(prevCounter => prevCounter - 1)
          setCountArray((prevCountArray) => 
            [...prevCountArray, "-1"]          )
        }}
        >Decrement</button>
        <button onClick={() => setCountArray([])}>Reset</button>
      </div>
    </>
  );
};

export default Counter;
