// Full Name: Antonio Caracas Celeste
// Section: IV-BSIT-A
// Activity: N2 - Modular Calculator
// Date: November 28, 2026

// Add two numbers.
function add(a, b) {
    return a + b;
}

// Subtract two numbers.
function subtract(a, b) {
    return a - b;
}

// Multiply two numbers.
function multiply(a, b) {
    return a * b;
}

// Divide two numbers safely.
function divide(a, b) {
    if (b === 0) {
        throw new Error("Cannot divide by zero.");
    }

    return a / b;
}

// Calculate the average of multiple numbers.
function average(numbers) {
    if (numbers.length === 0) {
        throw new Error("No numbers provided.");
    }

    let total = 0;

    for (const number of numbers) {
        total += number;
    }

    return total / numbers.length;
}

// Export the functions for other modules.
module.exports = {
    add,
    subtract,
    multiply,
    divide,
    average
};
