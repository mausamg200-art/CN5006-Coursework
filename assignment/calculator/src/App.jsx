
import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [display, setDisplay] = useState("");
  const [completed, setCompleted] = useState(false);

  const handleClick = (value) => {
    if (value === "C") {
      setDisplay("");
      setCompleted(false);
      return;
    }

    if (value === "=") {
      calculate();
      return;
    }

    if (completed) {
      if ("+-*/".includes(value)) {
        setDisplay(display.split("=")[1] + value);
      } else {
        setDisplay(value);
      }
      setCompleted(false);
      return;
    }

    setDisplay((previous) => previous + value);
  };

  const calculate = () => {
    // Only allow numbers and the four mathematical operators
    const expression = display.trim();

    if (!/^-?\d+(\.\d+)?[+\-*/]-?\d+(\.\d+)?$/.test(expression)) {
      return;
    }

    const operator = expression.match(/[+\-*/]/g);
    const index = expression.search(/[+\-*/]/);

    // Handle negative second numbers
    let splitIndex = -1;

    for (let i = 1; i < expression.length; i++) {
      if ("+*/".includes(expression[i]) ||
          (expression[i] === "-" && expression[i - 1] !== "e")) {
        splitIndex = i;
        break;
      }
    }

    if (splitIndex === -1) return;

    const first = Number(expression.slice(0, splitIndex));
    const second = Number(expression.slice(splitIndex + 1));
    const op = expression[splitIndex];

    let result;

    switch (op) {
      case "+":
        result = first + second;
        break;
      case "-":
        result = first - second;
        break;
      case "*":
        result = first * second;
        break;
      case "/":
        if (second === 0) {
          setDisplay("Cannot divide by 0");
          setCompleted(true);
          return;
        }
        result = first / second;
        break;
      default:
        return;
    }

    // Avoid floating-point display errors
    result = Number(result.toPrecision(12));

    setDisplay(`${expression}=${result}`);
    setCompleted(true);
  };

  // Keyboard support
  useEffect(() => {
    const handleKeyDown = (event) => {
      const key = event.key;

      if (/^[0-9.+\-*/]$/.test(key)) {
        handleClick(key);
      } else if (key === "Enter" || key === "=") {
        calculate();
      } else if (key === "Escape" || key === "Backspace") {
        if (key === "Escape") {
          setDisplay("");
          setCompleted(false);
        } else {
          setDisplay((previous) => {
            if (completed) return "";
            return previous.slice(0, -1);
          });
          setCompleted(false);
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [display, completed]);

  const buttons = [
    "1", "2", "3", "+",
    "4", "5", "6", "-",
    "7", "8", "9", "*",
    "C", "0", "=", "/"
  ];

  return (
    <div className="page">
      <h2 className="heading">Calculator</h2>

      <div className="calculator">

        <div className="screen">
          {display || "0"}
        </div>

        <div className="buttons">
          {buttons.map((button) => (
            <button
              key={button}
              onClick={() => handleClick(button)}
              className={
                button === "C"
                  ? "clear"
                  : ["+", "-", "*", "/", "="].includes(button)
                  ? "operator"
                  : "number"
              }
            >
              {button === "*" ? "X" : button}
            </button>
          ))}
        </div>

        <p className="footer">Mausam G</p>
      </div>
    </div>
  );
}

export default App;
