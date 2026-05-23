import { useState } from "react";
import "./App.css";

function App() {
  const [input, setInput] = useState("");

  const buttons = [
    "7",
    "8",
    "9",
    "/",
    "4",
    "5",
    "6",
    "*",
    "1",
    "2",
    "3",
    "-",
    "0",
    "C",
    "=",
    "+",
  ];

  const handleButtonClick = (button) => {
    // IF user presses "=" → calculate result
    if (button === "=") {
      try {
        setInput(eval(input));
      } catch (error) {
        setInput("Error");
      }
    }

    // IF user presses "C" → clear screen
    else if (button === "C") {
      setInput("");
    }

    // OTHERWISE → add button value to screen
    else {
      setInput(input + button);
    }
  };

  return (
    <div className="calculator">
      {/* SCREEN */}
      <input type="text" value={input} readOnly />

      {/* BUTTONS */}
      <div className="buttons">
        {buttons.map((button, index) => (
          <button key={index} onClick={() => handleButtonClick(button)}>
            {button}
          </button>
        ))}
      </div>
    </div>
  );
}

export default App;
