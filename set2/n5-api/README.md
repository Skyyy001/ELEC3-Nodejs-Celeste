# N5 - REST-style API

**Student:** Antonio Caracas Celeste
**Section:** IV-BSIT-A
**Course:** ELEC 3 - Node.js

## Description

A REST-style API for managing student records using
the built-in Node.js HTTP module. Student records
are stored in an array without a database.

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | /api/students | Retrieve all students |
| GET | /api/students/:id | Retrieve a student by ID |
| POST | /api/students | Add a new student |
| PUT | /api/students/:id | Update an existing student |
| DELETE | /api/students/:id | Remove a student |

## HTTP Status Codes

- 200 - Successful request
- 201 - Student created
- 400 - Invalid request
- 404 - Student or endpoint not found

## How to Run

From the repository root:

    node set2/n5-api/index.js

Base URL: http://localhost:8000

All API responses use JSON format.