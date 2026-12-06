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

// Send a JSON response with the correct status code.
function sendJSON(res, statusCode, data) {
    res.writeHead(statusCode, {
        "Content-Type": "application/json"
    });

    res.end(JSON.stringify(data));
}

// Create the HTTP server.
const server = http.createServer((req, res) => {

    const method = req.method;
    const pathname = req.url.split("?")[0];

    // GET all students.
    if (method === "GET" && pathname === "/api/students") {
        sendJSON(res, 200, students);
    }

    // GET one student by ID.
    else if (
        method === "GET" &&
        /^\/api\/students\/\d+$/.test(pathname)
    ) {
        const id = Number(pathname.split("/")[3]);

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

    // Handle unknown endpoints.
    else {
        sendJSON(res, 404, {
            message: "Endpoint not found"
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