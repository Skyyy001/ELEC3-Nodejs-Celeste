# ELEC 3 - Node.js

**Student:** Antonio Caracas Celeste
**Section:** IV-BSIT-A
**Course:** ELEC 3 - Node.js

## Set 1 Activities

| Activity | Description | Folder |
| --- | --- | --- |
| N1 | Project Setup and Package Management | [View Activity](set1/n1-setup/) |
| N2 | Modular Calculator | [View Activity](set1/n2-calculator/) |

### N1 - Project Setup and Package Management

A basic Node.js project demonstrating npm initialization,
package installation, dependencies, development dependencies,
and npm scripts.

**Installed Packages:**

- dayjs - Formats the current date and time.
- nodemon - Automatically restarts the program during development.

**How to run:**

cd set1/n1-setup
npm install
npm start

**Written Answers:**

[View N1 Answers](set1/n1-setup/N1_answers.docx)

**Version Check:**

![Version Check](set1/n1-setup/screenshots/N1_01_Version_Check.png)

**Package Configuration:**

![Package JSON](set1/n1-setup/screenshots/N1_02_Package_JSON.png)

**Program Output:**

![NPM Start Output](set1/n1-setup/screenshots/N1_03_NPM_Start_Output.png)


### N2 - Modular Calculator

A command-line calculator that demonstrates custom
modules, built-in modules, function exports, command-line
arguments, and error handling in Node.js.

**Features:**

- Addition, subtraction, multiplication, and division.
- Average calculation.
- Separate modules for calculations and formatting.
- Command-line input using process.argv.
- Built-in path module.
- Division by zero error handling.
- Unknown operation error handling.
- Numeric input validation.

**Project Files:**

- operations.js - Contains the mathematical functions.
- formatter.js - Formats the calculation results.
- index.js - Imports the modules and processes user input.

**How to run:**

```bash
cd set1/n2-calculator
node index.js add 12 8
node index.js subtract 20 5
node index.js multiply 6 4
node index.js divide 20 4
node index.js average 80 90 100
```

**Addition:**

![Addition](set1/n2-calculator/screenshots/N2_01_Addition.png)

**Subtraction:**

![Subtraction](set1/n2-calculator/screenshots/N2_02_Subtraction.png)

**Multiplication:**

![Multiplication](set1/n2-calculator/screenshots/N2_03_Multiplication.png)

**Division:**

![Division](set1/n2-calculator/screenshots/N2_04_Division.png)

**Average:**

![Average](set1/n2-calculator/screenshots/N2_05_Average.png)

**Division by Zero:**

![Division by Zero](set1/n2-calculator/screenshots/N2_06_Division_By_Zero.png)

**Unknown Operation:**

![Unknown Operation](set1/n2-calculator/screenshots/N2_07_Unknown_Operation.png)

**Invalid Numeric Input:**

![Invalid Number](set1/n2-calculator/screenshots/N2_08_Invalid_Number.png)