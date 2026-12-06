# ELEC 3 - Node.js

**Student:** Antonio Caracas Celeste
**Section:** IV-BSIT-A
**Course:** ELEC 3 - Elective 3

## Set 1 Activities

| Activity | Description | Folder |
| --- | --- | --- |
| N1 | Project Setup and Package Management | [View Activity](set1/n1-setup/) |
| N2 | Modular Calculator | [View Activity](set1/n2-calculator/) |
| N3 | File Manager with fs and path | [View Activity](set1/n3-file-manager/) |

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


### N3 - File Manager with fs and path

A command-line file management program that demonstrates
the built-in File System (fs) and path modules in Node.js.

**Features:**

- Create text files with user-provided content.
- Read and display file contents.
- Update files by appending new content.
- Delete existing files.
- List all stored files and their information.
- Prevent accidental overwriting of existing files.
- Handle missing files and invalid commands.

**Built-in Modules:**

- fs - Performs file creation, reading, updating,
  deletion, and directory operations.
- path - Constructs file paths and extracts file names
  and extensions using path.join(), path.basename(),
  and path.extname().

**Generated Text Files:**

- notes.txt
- profile.txt
- tasks.txt

All text files are stored inside the files directory
and were created using the program.

**How to run:**

```bash
cd set1/n3-file-manager
node index.js create demo.txt "Hello Node.js"
node index.js read demo.txt
node index.js update demo.txt "Additional content"
node index.js list
node index.js delete demo.txt
```

Use a new filename when creating a file to avoid
duplicate file errors.

**Create File:**

![Create File](set1/n3-file-manager/screenshots/N3_01_Create_File.png)

**Read File:**

![Read File](set1/n3-file-manager/screenshots/N3_02_Read_File.png)

**Read Missing File:**

![Read Missing File](set1/n3-file-manager/screenshots/N3_03_Read_Missing_File.png)

**Update File:**

![Update File](set1/n3-file-manager/screenshots/N3_04_Update_File.png)

**Delete File:**

![Delete File](set1/n3-file-manager/screenshots/N3_05_Delete_File.png)

**Delete Missing File:**

![Delete Missing File](set1/n3-file-manager/screenshots/N3_06_Delete_Missing_File.png)

**List Files:**

![List Files](set1/n3-file-manager/screenshots/N3_07_List_Files.png)


## Set 2 Activities

| Activity | Description | Folder |
| --- | --- | --- |
| N4 | Basic HTTP Server | [View Activity](set2/n4-server/) |
| N5 | Student REST-style API | [View Activity](set2/n5-api/) |
| N6 | Middleware and API Testing | [View Activity](set2/n6-middleware/) |

## N4 - Basic HTTP Server

A Node.js web server using the built-in HTTP module
to handle URL routes, requests, and responses.

### Features

- HTTP server listening on port 8000
- Home page with student name and section
- About page
- Contact page
- 404 Page not found response
- Correct HTTP status codes and Content-Type headers

### Routes

| Route | Description | Status Code |
| --- | --- | --- |
| / | Home page | 200 |
| /about | About page | 200 |
| /contact | Contact page | 200 |
| Unknown URL | Page not found | 404 |

### How to Run

    node set2/n4-server/index.js

Open http://localhost:8000/ in a web browser.

Press Ctrl+C to stop the server.

### Program Output

![Home Page](set2/n4-server/screenshots/N4_02_Home_Page.png)

![About Page](set2/n4-server/screenshots/N4_03_About_Page.png)

![Contact Page](set2/n4-server/screenshots/N4_04_Contact_Page.png)

![404 Page](set2/n4-server/screenshots/N4_05_Page_Not_Found.png)

## N5 - REST-style API

A Node.js REST-style API that manages student records
using GET, POST, PUT, and DELETE requests.

### How to Run

    node set2/n5-api/index.js

### API Documentation

[View API Endpoints](set2/n5-api/README.md)

### Program Output

![Student REST API](set2/n5-api/screenshots/N5_01_API_Output.png)

## N6 - Middleware and API Testing

An extended version of the N5 Student REST API
with custom middleware functions.

### Features

- Logger middleware
- HTTP method, URL, and date/time logging
- JSON Content-Type middleware
- Middleware execution using next()
- GET, POST, PUT, and DELETE endpoints
- API testing using Postman

### Middleware Execution Flow

HTTP Request → Logger Middleware → JSON Middleware
→ Route Handler → JSON Response

### How to Run

    node set2/n6-middleware/index.js

Base URL: http://localhost:8000

Use Postman to test the API endpoints.

### Written Explanation

[View N6 Answers](set2/n6-middleware/N6_answers.docx)

### API Testing Screenshots

![GET All Students](set2/n6-middleware/screenshots/N6_01_GET_All_Students.png)

![GET Student by ID](set2/n6-middleware/screenshots/N6_02_GET_Student_By_ID.png)

![POST Add Student](set2/n6-middleware/screenshots/N6_03_POST_Add_Student.png)

![PUT Update Student](set2/n6-middleware/screenshots/N6_04_PUT_Update_Student.png)

![DELETE Student](set2/n6-middleware/screenshots/N6_05_DELETE_Student.png)

![Logger Output](set2/n6-middleware/screenshots/N6_06_Logger_Output.png)