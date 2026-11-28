// Full Name: Antonio Caracas Celeste
// Section: IV-BSIT-A
// Activity: N2 - Modular Calculator
// Date: November 28, 2026

// Format the calculation result for display.
function formatResult(operation, numbers, result) {
    const symbols = {
        add: "+",
        subtract: "-",
        multiply: "*",
        divide: "/"
    };

    if (operation === "average") {
        return `Average of ${numbers.join(", ")} = ${result}`;
    }

    return `${numbers[0]} ${symbols[operation]} ${numbers[1]} = ${result}`;
}

// Export the formatting function.
module.exports = { formatResult };