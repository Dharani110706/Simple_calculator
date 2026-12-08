<<<<<<< HEAD
# Ex04 Simple Calculator - React Project
## Date:08-12-2026
## Name : DHARANI SREE P
## Reg No : 212224040071

## AIM
To  develop a Simple Calculator using React.js with clean and responsive design, ensuring a smooth user experience across different screen sizes.

## ALGORITHM
### STEP 1
Create a React App.

### STEP 2
Open a terminal and run:
  <ul><li>npx create-react-app simple-calculator</li>
  <li>cd simple-calculator</li>
  <li>npm start</li></ul>

### STEP 3
Inside the src/ folder, create a new file Calculator.js and define the basic structure.

### STEP 4
Plan the UI: Display screen, number buttons (0-9), operators (+, -, *, /), clear (C), and equal (=).

### STEP 5
Create a new file Calculator.css in src/ and add the styling.

### STEP 6
Open src/App.js and modify it.

### STEP 7
Start the development server.
  npm start

### STEP 8
Open http://localhost:3000/ in the browser.

### STEP 9
Test the calculator by entering numbers and operations.

### STEP 10
Fix styling issues and refine content placement.

### STEP 11
Deploy the website.

### STEP 12
Upload to GitHub Pages for free hosting.

## PROGRAM

<<<<<<< HEAD
App.jsx
```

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
```
main.jsx
```

import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```
index.css
```

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html,
body,
#root {
  min-height: 100%;
  width: 100%;
}

body {
  font-family: 'Segoe UI', Arial, sans-serif;
}

button {
  font-family: inherit;
}
```
App.css
```

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Segoe UI', sans-serif;
}

.page {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(135deg, #101426, #252b48, #151a30);
  padding: 25px;
}

.calculator {
  width: 350px;
  background: #1c2238;
  padding: 25px;
  border-radius: 25px;
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.5);
}

.heading {
  text-align: center;
  color: white;
  margin-bottom: 25px;
}

.heading h2 {
  font-size: 24px;
  letter-spacing: 3px;
}

.heading p {
  color: #9ba6c8;
  font-size: 12px;
  margin-top: 7px;
}

.display {
  background: #101426;
  padding: 20px;
  border-radius: 15px;
  text-align: right;
  margin-bottom: 20px;
  min-height: 100px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  overflow: hidden;
}

.expression {
  color: #929bb8;
  font-size: 15px;
  min-height: 22px;
}

.result {
  color: white;
  font-size: 35px;
  font-weight: bold;
  overflow-wrap: anywhere;
}

.buttons {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
}

button {
  height: 58px;
  border: none;
  border-radius: 13px;
  background: #303955;
  color: white;
  font-size: 21px;
  font-weight: 600;
  cursor: pointer;
  transition: 0.2s;
}

button:hover {
  background: #465276;
  transform: translateY(-3px);
}

button:active {
  transform: scale(0.95);
}

.special {
  background: #4a365f;
  color: #e5b9ff;
}

.special:hover {
  background: #63477d;
}

.operator {
  background: #245d78;
  color: #8ce0ff;
}

.operator:hover {
  background: #327b9d;
}

.equal {
  background: linear-gradient(135deg, #7656ed, #a34fe8);
  color: white;
}

.equal:hover {
  background: #946df5;
}

.zero {
  grid-column: span 2;
}

.footer {
  text-align: center;
  color: #aab4d0;
  font-size: 11px;
  line-height: 1.8;
  margin-top: 22px;
  border-top: 1px solid #39425d;
  padding-top: 15px;
}

@media (max-width: 400px) {
  .calculator {
    width: 100%;
    padding: 18px;
  }

  button {
    height: 53px;
  }
}
```
=======
>>>>>>> 4a90706711f6100f5a9f2f3821b6ec218990f611


## OUTPUT

<<<<<<< HEAD
![Calculator Output](src/image.png)

![Calculator Output](src/image1.png)

![Calculator Output](src/image2.png)



## RESULT
The program for developing a simple calculator in React.js is executed successfully.