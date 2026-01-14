const display = document.getElementById("display");
const buttons = document.querySelectorAll(".calculator__buttons button");
const clearBtn = document.getElementById("clear");

let currentValue = "";
const operators = ["+", "-", "*", "/"];

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.textContent.trim();

    // Botón Igual
    if (value === "=") {
      calculate();
      return;
    }

    // Raíz cuadrada
    if (value === "√") {
      if (currentValue) {
        const result = Math.sqrt(parseFloat(currentValue));
        currentValue = Math.round(result * 10000000000) / 10000000000;
        display.value = currentValue;
      }
      return;
    }

    // Porcentaje
    if (value === "%") {
      if (currentValue) {
        const result = parseFloat(currentValue) / 100;
        currentValue = Math.round(result * 10000000000) / 10000000000;
        display.value = currentValue;
      }
      return;
    }

    // Convertir símbolos especiales
    let inputValue = value;
    if (value === "÷") {
      inputValue = "/";
    } else if (value === "×") {
      inputValue = "*";
    }

    // Validar operadores
    if (operators.includes(inputValue)) {
      handleOperator(inputValue);
    } else {
      handleInput(inputValue);
    }
  });
});

clearBtn.addEventListener("click", () => {
  currentValue = "";
  display.value = "";
});

function handleInput(value) {
  // Validar punto decimal
  if (value === ".") {
    const lastOperatorIndex = Math.max(
      currentValue.lastIndexOf("+"),
      currentValue.lastIndexOf("-"),
      currentValue.lastIndexOf("*"),
      currentValue.lastIndexOf("/")
    );
    
    const lastNumber = currentValue.substring(lastOperatorIndex + 1);
    if (lastNumber.includes(".")) {
      return;
    }
  }
  
  currentValue += value;
  display.value = currentValue;
}

function handleOperator(operator) {
  if (!currentValue || operators.includes(currentValue[currentValue.length - 1])) {
    return;
  }
  
  currentValue += operator;
  display.value = currentValue;
}

function calculate() {
  if (!currentValue) return;
  
  try {
    const result = Function('"use strict"; return (' + currentValue + ')')();
    currentValue = Math.round(result * 10000000000) / 10000000000;
    display.value = currentValue;
  } catch {
    display.value = "Error";
    currentValue = "";
  }
}
