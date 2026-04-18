// Array to store history
let history = [];

// Function to add calculation to history
function addToHistory(num1, operator, num2, result) {
    history.push({
        operand1: num1,
        operator: operator,
        operand2: num2,
        result: result
    });
}

// Addition
function add(a, b) {
    let result = a + b;
    addToHistory(a, "+", b, result);
    return result;
}

// Subtraction
function subtract(a, b) {
    let result = a - b;
    addToHistory(a, "-", b, result);
    return result;
}

// Multiplication
function multiply(a, b) {
    let result = a * b;
    addToHistory(a, "*", b, result);
    return result;
}

// Division
function divide(a, b) {
    if (b === 0) {
        console.log("Error: Cannot divide by zero");
        return null;
    }
    let result = a / b;
    addToHistory(a, "/", b, result);
    return result;
}

// Display history
function displayHistory() {
    if (history.length === 0) {
        console.log("No calculations found.");
        return;
    }

    console.log("Calculation History:");
    history.forEach((calc, index) => {
        console.log(
            `${index + 1}: ${calc.operand1} ${calc.operator} ${calc.operand2} = ${calc.result}`
        );
    });
}
add(5, 3); // 8
subtract(10, 4); // 6
multiply(7, 6); // 42
divide(20, 5); // 4
divide(10, 0); // Error: Cannot divide by zero

displayHistory();