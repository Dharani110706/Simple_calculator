
import React, { useState } from "react";
import "./App.css";

function App() {
  const [display, setDisplay] = useState("0");
  const [previous, setPrevious] = useState(null);
  const [operator, setOperator] = useState(null);
  const [newNumber, setNewNumber] = useState(false);

  const handleNumber = (value) => {
    if (newNumber) {
      setDisplay(value);
      setNewNumber(false);
    } else {
      setDisplay(display === "0" ? value : display + value);
    }
  };

  const handleOperator = (op) => {
    setPrevious(parseFloat(display));
    setOperator(op);
    setNewNumber(true);
  };

  const calculate = () => {
    if (previous === null || !operator) return;

    const current = parseFloat(display);
    let result;

    switch (operator) {
      case "+":
        result = previous + current;
        break;
      case "-":
        result = previous - current;
        break;
      case "×":
        result = previous * current;
        break;
      case "÷":
        result = current === 0 ? "Error" : previous / current;
        break;
      default:
        return;
    }

    setDisplay(
      result === "Error"
        ? "Error"
        : String(Number(result.toFixed(8)))
    );
    setPrevious(null);
    setOperator(null);
    setNewNumber(true);
  };

  const clear = () => {
    setDisplay("0");
    setPrevious(null);
    setOperator(null);
    setNewNumber(false);
  };

  const deleteNumber = () => {
    if (newNumber) return;
    setDisplay(display.length > 1 ? display.slice(0, -1) : "0");
  };

  const percentage = () => {
    setDisplay(String(parseFloat(display) / 100));
  };

  const decimal = () => {
    if (newNumber) {
      setDisplay("0.");
      setNewNumber(false);
    } else if (!display.includes(".")) {
      setDisplay(display + ".");
    }
  };

  return (
    <div className="page">
      <div className="calculator">
        <div className="heading">
          <h2>CALCULATOR</h2>
          <p>Simple & Smart Calculation</p>
        </div>

        <div className="display">
          <div className="expression">
            {previous !== null ? `${previous} ${operator}` : ""}
          </div>
          <div className="result">{display}</div>
        </div>

        <div className="buttons">
          <button className="special" onClick={clear}>AC</button>
          <button className="special" onClick={deleteNumber}>DEL</button>
          <button className="special" onClick={percentage}>%</button>
          <button className="operator" onClick={() => handleOperator("÷")}>÷</button>

          <button onClick={() => handleNumber("7")}>7</button>
          <button onClick={() => handleNumber("8")}>8</button>
          <button onClick={() => handleNumber("9")}>9</button>
          <button className="operator" onClick={() => handleOperator("×")}>×</button>

          <button onClick={() => handleNumber("4")}>4</button>
          <button onClick={() => handleNumber("5")}>5</button>
          <button onClick={() => handleNumber("6")}>6</button>
          <button className="operator" onClick={() => handleOperator("-")}>−</button>

          <button onClick={() => handleNumber("1")}>1</button>
          <button onClick={() => handleNumber("2")}>2</button>
          <button onClick={() => handleNumber("3")}>3</button>
          <button className="operator" onClick={() => handleOperator("+")}>+</button>

          <button className="zero" onClick={() => handleNumber("0")}>0</button>
          <button onClick={decimal}>.</button>
          <button className="equal" onClick={calculate}>=</button>
        </div>

        <div className="footer">
          <p>Designed by: DHARANI SREE P</p>
          <p>Register Number: 212224040071</p>
        </div>
      </div>
    </div>
  );
}

export default App;
