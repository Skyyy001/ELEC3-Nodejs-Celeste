// Full Name: Antonio Caracas Celeste
// Section: IV-BSIT-A
// Activity: N2 - Modular Calculator
// Date: November 28, 2026

// Import custom and built-in modules.
const operations = require("./operations");
const formatter = require("./formatter");
const path = require("path");

// Display program information.
console.log("================================");
console.log("       MODULAR CALCULATOR");
console.log("================================");
console.log("Student: Antonio Caracas Celeste");
console.log("Section: IV-BSIT-A");
console.log("");

// Read command-line arguments.
const args = process.argv.slice(2);
const operation = (args[0] || "").toLowerCase();
const numbers = args.slice(1).map(Number);

// Supported calculator operations.
const validOperations = [
    "add",
    "subtract",
    "multiply",
    "divide",
    "average"
];

try {
    // Validate the requested operation.
    if (!validOperations.includes(operation)) {
        throw new Error("Unknown operation.");
    }

    // Validate the entered numbers.
    if (numbers.length < 2) {
        throw new Error("Enter at least two numbers.");
    }

    if (args.slice(1).some(value => value.trim() === "") ||
        numbers.some(number => !Number.isFinite(number))) {
        throw new Error("Please enter valid numbers.");
    }

    let result;

    if (operation === "average") {
        result = operations.average(numbers);
    } else {
        if (numbers.length !== 2) {
            throw new Error("This operation requires exactly two numbers.");
        }

        result = operations[operation](numbers[0], numbers[1]);
    }

    // Display the formatted result.
    console.log("Result:", formatter.formatResult(
        operation,
        numbers,
        result
    ));

} catch (error) {
    console.log("Error:", error.message);

    console.log(
        `Usage: node ${path.basename(__filename)} <operation> <numbers>`
    );

    console.log("Available operations:", validOperations.join(", "));
}