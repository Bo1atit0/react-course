import { useState } from "react";

const Counter = () => {
  const [counter, setCounter] = useState(0);
  const [countArray, setCountArray] = useState([])

  return (
    <>
      <h1>Counter: {counter}</h1>
      <div>
        <button 
        onClick={() => {
          setCounter((prevCounter) => prevCounter + 1 )
          setCountArray((prevCountArray) => {
            const updatedCountArray = [...prevCountArray, "+1"]
            console.log(updatedCountArray)
            return updatedCountArray;
          })
        }}>Increment</button>
        <button 
        onClick={ () => {
          setCounter(prevCounter => prevCounter - 1)
          setCountArray((prevCountArry) => {
            const updatedCountArray = [ ...prevCountArry, "-1"]
            console.log(updatedCountArray)
            return updatedCountArray;
          })
        }}
        >Decrement</button>
        <button onClick={() => setCounter(0)}>Reset</button>
      </div>
    </>
  );
};

export default Counter;
