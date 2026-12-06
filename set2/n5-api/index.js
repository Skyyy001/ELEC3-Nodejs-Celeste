// Full Name: Antonio Caracas Celeste
// Section: IV-BSIT-A
// Activity: N5 - REST-style API
// Date: December 6, 2026

const http = require("http");

const PORT = 8000;

// Store student records in an array.
let students = [
    {
        id: 1,
        name: "Julian Sterling",
        section: "IV-BSIT-D",
        grade: 95
    },
    {
        id: 2,
        name: "Dominic Moretti",
        section: "IV-BSIT-D",
        grade: 89
    },
    {
        id: 3,
        name: "Ethan Vance",
        section: "IV-BSIT-D",
        grade: 90
    }
];

let nextId = 4;

// Send JSON responses.
function sendJSON(res, statusCode, data) {
    res.writeHead(statusCode, {
        "Content-Type": "application/json"
    });

    res.end(JSON.stringify(data));
}

// Read and parse the JSON request body.
async function readBody(req) {
    let body = "";

    for await (const chunk of req) {
        body += chunk;
    }

    return JSON.parse(body);
}

// Validate student information.
function validStudent(data) {
    return data &&
        typeof data.name === "string" &&
        data.name.trim() !== "" &&
        typeof data.section === "string" &&
        data.section.trim() !== "" &&
        typeof data.grade === "number" &&
        data.grade >= 0 &&
        data.grade <= 100;
}

// Create the HTTP server.
const server = http.createServer(async (req, res) => {

    const method = req.method;
    const pathname = req.url.split("?")[0];

    const idRoute = /^\/api\/students\/\d+$/.test(pathname);

    const id = idRoute
        ? Number(pathname.split("/")[3])
        : null;

    try {

        // GET all students.
        if (method === "GET" && pathname === "/api/students") {

            sendJSON(res, 200, students);

        }

        // GET one student by ID.
        else if (method === "GET" && idRoute) {

            const student = students.find(
                student => student.id === id
            );

            if (student) {
                sendJSON(res, 200, student);
            } else {
                sendJSON(res, 404, {
                    message: "Student not found"
                });
            }

        }

        // POST - Add a new student.
        else if (method === "POST" && pathname === "/api/students") {

            const data = await readBody(req);

            if (!validStudent(data)) {
                return sendJSON(res, 400, {
                    message: "Invalid student information"
                });
            }

            const newStudent = {
                id: nextId++,
                name: data.name,
                section: data.section,
                grade: data.grade
            };

            students.push(newStudent);

            sendJSON(res, 201, newStudent);

        }

        // PUT - Update an existing student.
        else if (method === "PUT" && idRoute) {

            const student = students.find(
                student => student.id === id
            );

            if (!student) {
                return sendJSON(res, 404, {
                    message: "Student not found"
                });
            }

            const data = await readBody(req);

            if (!validStudent(data)) {
                return sendJSON(res, 400, {
                    message: "Invalid student information"
                });
            }

            student.name = data.name;
            student.section = data.section;
            student.grade = data.grade;

            sendJSON(res, 200, student);

        }

        // DELETE - Remove a student.
        else if (method === "DELETE" && idRoute) {

            const index = students.findIndex(
                student => student.id === id
            );

            if (index === -1) {
                return sendJSON(res, 404, {
                    message: "Student not found"
                });
            }

            students.splice(index, 1);

            sendJSON(res, 200, {
                message: "Student deleted successfully"
            });

        }

        // Handle unknown endpoints.
        else {

            sendJSON(res, 404, {
                message: "Endpoint not found"
            });

        }

    } catch (error) {

        sendJSON(res, 400, {
            message: "Invalid request body"
        });

    }

});

// Start the API server.
server.listen(PORT, () => {
    console.log("================================");
    console.log("       STUDENT REST API");
    console.log("================================");
    console.log("Student: Antonio Caracas Celeste");
    console.log("Section: IV-BSIT-A");
    console.log(`Server running at http://localhost:${PORT}`);
});