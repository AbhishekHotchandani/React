import logo from "./logo.svg";
import "./App.css";
import { useState } from "react";

function App() {
  return <Color />;
}

function Color() {
  function handleClick(e) {
    setSelectedColor(e.target.innerText);
  }

  let [selectedColor, setSelectedColor] = useState("");

  return (
    <div id="container">
      <button class="btn" onClick={handleClick}>
        Green
      </button>
      <button class="btn" onClick={handleClick}>
        Blue
      </button>
      <button class="btn" onClick={handleClick}>
        red
      </button>
    {
      selectedColor===""?<p>No color is selected</p>: <p style={{color:selectedColor}}>you selected {selectedColor}</p>
      // since the condition is inside jsx we have made use of ternary operatory rather than if else 
        
    }

        {/* in style you put 2 curly braces one is for js mode while other one is for js object */}
  
    </div>
  );
}

export default App;
