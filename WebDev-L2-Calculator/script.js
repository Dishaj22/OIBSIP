
const currentDisplay = document.getElementById("current");
const previousDisplay = document.getElementById("previous");
const buttons = document.querySelector(".buttons");

let currentNumber = "0";
let previousNumber = "";
let operator = null;
let resetDisplay = false;

function updateDisplay() {
    currentDisplay.textContent = currentNumber;
    previousDisplay.textContent = previousNumber;
}

function appendNumber(number) {
    if (resetDisplay) {
        currentNumber = number;
        resetDisplay = false;
    } else if (currentNumber === "0") {
        currentNumber = number;
    } else {
        currentNumber += number;
    }

    updateDisplay();
}

function chooseOperator(selectedOperator) {
    if (operator !== null) {
        calculate();
    }

    previousNumber = currentNumber;
    operator = selectedOperator;
    resetDisplay = true;
    updateDisplay();
}

function calculate() {
    if (operator === null) return;

    const first = Number(previousNumber);
    const second = Number(currentNumber);
    let answer;

    switch (operator) {
        case "+":
            answer = first + second;
            break;
        case "-":
            answer = first - second;
            break;
        case "*":
            answer = first * second;
            break;
        case "/":
            if (second === 0) {
                currentNumber = "Cannot divide by zero";
                previousNumber = "";
                operator = null;
                updateDisplay();
                resetDisplay = true;
                return;
            }
            answer = first / second;
            break;
    }

    currentNumber = String(Number(answer.toPrecision(12)));
    previousNumber = "";
    operator = null;
    resetDisplay = true;
    updateDisplay();
}

function clearCalculator() {
    currentNumber = "0";
    previousNumber = "";
    operator = null;
    resetDisplay = false;
    updateDisplay();
}

function deleteNumber() {
    if (resetDisplay) return;

    currentNumber = currentNumber.length > 1
        ? currentNumber.slice(0, -1)
        : "0";

    updateDisplay();
}

function addDecimal() {
    if (resetDisplay) {
        currentNumber = "0";
        resetDisplay = false;
    }

    if (!currentNumber.includes(".")) {
        currentNumber += ".";
    }

    updateDisplay();
}

function changeSign() {
    if (currentNumber === "0") return;

    currentNumber = String(Number(currentNumber) * -1);
    updateDisplay();
}

function percentage() {
    currentNumber = String(Number(currentNumber) / 100);
    updateDisplay();
}

buttons.addEventListener("click", function (event) {
    const button = event.target;

    if (button.dataset.number !== undefined) {
        appendNumber(button.dataset.number);
    }

    if (button.dataset.operator) {
        chooseOperator(button.dataset.operator);
    }

    switch (button.dataset.action) {
        case "clear":
            clearCalculator();
            break;
        case "delete":
            deleteNumber();
            break;
        case "decimal":
            addDecimal();
            break;
        case "sign":
            changeSign();
            break;
        case "percent":
            percentage();
            break;
        case "calculate":
            calculate();
            break;
    }
});

document.addEventListener("keydown", function (event) {
    if (event.key >= "0" && event.key <= "9") {
        appendNumber(event.key);
    } else if (["+", "-", "*", "/"].includes(event.key)) {
        chooseOperator(event.key);
    } else if (event.key === "Enter" || event.key === "=") {
        calculate();
    } else if (event.key === "Backspace") {
        deleteNumber();
    } else if (event.key === "Escape") {
        clearCalculator();
    } else if (event.key === ".") {
        addDecimal();
    }
});

updateDisplay();
