// Full Name: Antonio Caracas Celeste
// Section: IV-BSIT-A
// Activity: N3 - File Manager with fs and path
// Date: November 28, 2026

// import built-in Node.js modules.
const fs = require("fs");
const path = require("path");

// set the directory for storing text files.
const filesDirectory = path.join(__dirname, "files");

// create the directory if it does not exist.
if (!fs.existsSync(filesDirectory)) {
    fs.mkdirSync(filesDirectory);
}

// validate the filename and build its path.
function getFilePath(fileName) {
    if (!fileName || !/^[a-zA-Z0-9_-]+\.txt$/.test(fileName)) {
        throw new Error("Please enter a valid .txt filename.");
    }

    return path.join(filesDirectory, fileName);
}

// create a new text file with content.
function createFile(fileName, content) {
    const filePath = getFilePath(fileName);

    fs.writeFileSync(filePath, content, {
        encoding: "utf8",
        flag: "wx"
    });

    console.log("File created successfully:", fileName);
    console.log("Full path:", filePath);
    console.log("Content:", content);
}

// read and display the contents of a file.
function readFile(fileName) {
    const filePath = getFilePath(fileName);
    const content = fs.readFileSync(filePath, "utf8");

    console.log("File name:", fileName);
    console.log("Content:");
    console.log(content);
}
// Update a file by appending new content.
function updateFile(fileName, content) {
    const filePath = getFilePath(fileName);

    if (!fs.existsSync(filePath)) {
        throw new Error("File does not exist.");
    }

    fs.appendFileSync(filePath, "\n" + content, "utf8");

    console.log("File updated successfully:", fileName);
    console.log("Updated content:");
    console.log(fs.readFileSync(filePath, "utf8"));
}
// Delete an existing text file.
function deleteFile(fileName) {
    const filePath = getFilePath(fileName);

    fs.unlinkSync(filePath);

    console.log("File deleted successfully:", fileName);
}
// Display all files and their information.
function listFiles() {
    const entries = fs.readdirSync(filesDirectory, {
        withFileTypes: true
    });

    const files = entries.filter(entry => entry.isFile());

    if (files.length === 0) {
        console.log("No files found.");
        return;
    }

    console.log("===== STORED FILES =====");

    for (const file of files) {
        const filePath = path.join(filesDirectory, file.name);

        console.log("------------------------------");
        console.log("Full path:", filePath);
        console.log("File name:", path.basename(filePath));
        console.log("Extension:", path.extname(filePath));
        console.log("Contents:");
        console.log(fs.readFileSync(filePath, "utf8"));
    }

    console.log("------------------------------");
    console.log("Total files:", files.length);
}
// display program information.
console.log("================================");
console.log("       NODE.JS FILE MANAGER");
console.log("================================");
console.log("Student: Antonio Caracas Celeste");
console.log("Section: IV-BSIT-A");
console.log("");

// read command-line arguments.
const args = process.argv.slice(2);
const command = (args[0] || "").toLowerCase();
const fileName = args[1];
const content = args.slice(2).join(" ");

try {
    switch (command) {
        case "create":
            if (!content.trim()) {
                throw new Error("Please enter file content.");
            }

            createFile(fileName, content);
            break;

        case "read":
            readFile(fileName);
            break;

        case "update":
            if (!content.trim()) {
                throw new Error("Please enter additional content.");
            }

            updateFile(fileName, content);
            break;

        case "delete":
            deleteFile(fileName);
            break;

        case "list":
            listFiles();
            break;

        default:
            console.log("Error: Unknown or missing command.");
            console.log("\nAvailable commands:");
            console.log('node index.js create notes.txt "Hello"');
            console.log("node index.js read notes.txt");
            console.log('node index.js update notes.txt "New text"');
            console.log("node index.js delete notes.txt");
            console.log("node index.js list");
    }

} catch (error) {
    if (error.code === "ENOENT") {
        console.log("Error: File does not exist.");
    } else if (error.code === "EEXIST") {
        console.log("Error: File already exists.");
    } else {
        console.log("Error:", error.message);
    }
}