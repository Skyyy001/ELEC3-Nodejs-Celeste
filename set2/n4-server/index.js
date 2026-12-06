// Full Name: Antonio Caracas Celeste
// Section: IV-BSIT-A
// Activity: N4 - Basic HTTP Server
// Date: December 5, 2026

const http = require("http");

const PORT = 8000;

// Create an HTTP server.
const server = http.createServer((req, res) => {

    // Home page route.
    if (req.url === "/") {

        res.writeHead(200, {
            "Content-Type": "text/html; charset=utf-8"
        });

        res.end(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>Home Page</title>
            </head>
            <body>
                <h1>Welcome to My Node.js Website</h1>

                <p>Name: Antonio C. Celeste</p>
                <p>Section: IV-BSIT-A</p>
                <p>Course: ELEC 3 - Elective 3</p>
                <p>Activity: N4 - Basic HTTP Server</p>

                <a href="/">Home</a> |
                <a href="/about">About</a>
            </body>
            </html>
        `);

    // About page route.
    } else if (req.url === "/about") {

        res.writeHead(200, {
            "Content-Type": "text/html; charset=utf-8"
        });

        res.end(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>About Me</title>
            </head>
            <body>
                <h1>About Me</h1>

                <p>My name is Antonio C. Celeste.</p>

                <p>I am a fourth-year BS Information
                Technology student from IV-BSIT-A.</p>

                <p>I'm currently learning web development,
                programming, and Node.js server-side
                development.</p>

                <a href="/">Home</a> |
                <a href="/about">About</a>
            </body>
            </html>
        `);

    // Handle unknown routes.
    } else {

        res.writeHead(404, {
            "Content-Type": "text/plain; charset=utf-8"
        });

        res.end("Page not found");

    }
});

// Start the server on port 8000.
server.listen(PORT, () => {
    console.log("================================");
    console.log("       BASIC HTTP SERVER");
    console.log("================================");
    console.log("Student: Antonio C. Celeste");
    console.log("Section: IV-BSIT-A");
    console.log(`Server running at http://localhost:${PORT}`);
});