// Full Name: Antonio Caracas Celeste
// Section: IV-BSIT-A
// Activity: N4 - Basic HTTP Server
// Date: December 6, 2026

const http = require("http");

const PORT = 8000;

// Generate a complete HTML response.
function sendPage(res, statusCode, title, content) {
    res.writeHead(statusCode, {
        "Content-Type": "text/html; charset=utf-8"
    });

    res.end(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <title>${title}</title>

            <style>
                body {
                    font-family: Arial, sans-serif;
                    background-color: #f4f6f9;
                    color: #222;
                    margin: 40px;
                }

                .container {
                    max-width: 750px;
                    margin: auto;
                    padding: 30px;
                    background-color: white;
                    border-radius: 10px;
                    box-shadow: 0 2px 10px #ddd;
                }

                h1 {
                    color: #183153;
                }

                nav {
                    margin: 20px 0;
                }

                nav a {
                    color: #2563eb;
                    margin-right: 20px;
                    text-decoration: none;
                }

                footer {
                    border-top: 1px solid #ddd;
                    margin-top: 25px;
                    padding-top: 15px;
                    color: #555;
                }
            </style>
        </head>

        <body>
            <div class="container">
                <nav>
                    <a href="/">Home</a>
                    <a href="/about">About</a>
                    <a href="/contact">Contact</a>
                </nav>

                ${content}

                <footer>
                    Antonio C. Celeste | IV-BSIT-A
                    <br>
                    ELEC 3 - Node.js | N4
                </footer>
            </div>
        </body>
        </html>
    `);
}

// Create an HTTP server and handle routes.
const server = http.createServer((req, res) => {

    const pathname = req.url.split("?")[0];

    // Home page.
    if (pathname === "/") {

        sendPage(res, 200, "Home Page", `
            <h1>Welcome to My Node.js Website</h1>
            <p>Name: Antonio C. Celeste</p>
            <p>Section: IV-BSIT-A</p>
            <p>Course: ELEC 3 - Node.js</p>
            <p>Activity: N4 - Basic HTTP Server</p>
        `);

    // About page.
    } else if (pathname === "/about") {

        sendPage(res, 200, "About Me", `
            <h1>About Me</h1>

            <p>My name is Antonio C. Celeste.</p>

            <p>I am a fourth-year BS Information
            Technology student from IV-BSIT-A.</p>

            <p>I'm currently learning web development,
            programming, and Node.js server-side
            development.</p>
        `);

    // Contact page.
    } else if (pathname === "/contact") {

        sendPage(res, 200, "Contact Page", `
            <h1>Contact Me</h1>
            <p>Name: Antonio C. Celeste</p>
            <p>Section: IV-BSIT-A</p>
            <p>GitHub: Skyyy001</p>

            <p>
                <a href="https://github.com/Skyyy001">
                    Visit My GitHub Profile
                </a>
            </p>
        `);

    // Return HTTP 404 for unknown URLs.
    } else {

        sendPage(res, 404, "Page Not Found", `
            <h1>404 - Page not found</h1>

            <p>The requested page does not exist.</p>

            <p><a href="/">Return to Home Page</a></p>
        `);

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