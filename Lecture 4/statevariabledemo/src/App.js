import logo from "./logo.svg";
import "./App.css";
import { useState } from "react";

function App() {
  return (
    <div className="App">
      <Counter />
    </div>
  )
}

function Counter() {
  function handleClick() {
    // setCount((count + 1));
    // setCount((count + 1));
    // setCount(( count + 1));
    //
    setCount((count)=>count+1)
    setCount((count)=>count+1)
    setCount((count)=>count+1)

    console.log("hi")

    //forever from now , you have to pass callback if u are using existing state value to derive next value 

  }
  let [count, setCount] = useState(0);
  return (
    <>
      {/* <button onClick={()=> setCount(()=>count++)}>Click</button> */}
      <button onClick={handleClick}>Click</button>

  {/* you dont call the function directly handleClick() XXXX, 
      you either handover function - handleClick or 
      you handover a callback ()=>handleClick() that calls the function  */}

      <p> Counter:{count}</p>
    </>
  );
}

// state is a memory of your component ,if a value is going to be changed in the future 

export default App;
