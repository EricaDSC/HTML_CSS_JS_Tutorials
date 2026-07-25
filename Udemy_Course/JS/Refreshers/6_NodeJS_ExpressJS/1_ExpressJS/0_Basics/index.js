// ======================================================
// EXPRESS.JS GRIMOIRE
//
// Welcome to the kingdom of web servers.
//
// Express is a lightweight framework built on Node.js
// that allows us to build web applications and APIs
// with minimal setup.
//
// Instead of manually handling every incoming request,
// Express provides a clean and organized way to define
// how our server responds.
//
// Topics covered:
//
// - Creating an Express Server
// - HTTP Methods
// - Routes
// - Request & Response Objects
// - Starting the Server
// ======================================================



// ======================================================
// INSTALLING EXPRESS
// ======================================================

// Install Express into your project.
//
// npm install express


// Install Nodemon globally.
//
// Nodemon automatically restarts
// your server whenever a file changes.
//
// npm install -g nodemon
//
// Run your project:
//
// nodemon index.js



// ======================================================
// SUMMONING EXPRESS
// ======================================================

// Import the Express framework.

import express from "express";


// Create an Express application.
//
// Think of this as founding your kingdom.
//
// Every incoming traveller (request)
// will pass through this kingdom.

const app = express();


// Choose which port the kingdom
// will listen on.
//
// Ports are like castle gates.
// Visitors must arrive through
// the correct gate.

const port = 3000;



// ======================================================
// HTTP METHODS
// ======================================================

// HTTP methods describe what a visitor
// wants to do when arriving at the server.
//
// The most common methods are:
//
// GET
//     Retrieve information.
//
// POST
//     Send new information.
//
// PUT
//     Replace existing information.
//
// PATCH
//     Update part of existing information.
//
// DELETE
//     Remove information.



// ======================================================
// GET REQUESTS
// ======================================================

// GET requests ask the kingdom
// to reveal information.
//
// Visiting:
//
// http://localhost:3000/
//
// sends a GET request
// to the root route.

app.get("/", (req, res) => {

    // req
    //
    // The incoming request.
    //
    // Contains information such as:
    //
    // - URL
    // - Headers
    // - Parameters
    // - Query strings
    //
    // Think of it as the traveller's scroll.

    // console.log(req);


    // res
    //
    // The server's response.
    //
    // This is how we answer
    // the traveller.

    res.send("<h1>Howdy</h1>");

});



// Additional routes.
//
// Each route represents
// a different destination
// within the kingdom.

// app.get("/about", (req, res) => {
//
//     res.send("<h1>Tea Tavern</h1>");
//
// });


// app.get("/contact", (req, res) => {
//
//     res.send("<h1>Send a Messenger Raven</h1>");
//
// });




// ======================================================
// POST REQUESTS
// ======================================================

// POST sends new information
// to the server.
//
// Common examples:
//
// - Login
// - Registration
// - Contact forms
// - Uploading files

app.post("/register", (req, res) => {

    // sendStatus()
    //
    // Sends an HTTP status code.

    res.sendStatus(200);

});




// ======================================================
// PUT REQUESTS
// ======================================================

// PUT replaces an entire resource.
//
// Imagine replacing
// an adventurer's complete
// guild record.

app.put("/user/erica", (req, res) => {

    res.sendStatus(200);

});




// ======================================================
// PATCH REQUESTS
// ======================================================

// PATCH updates only part
// of a resource.
//
// Instead of replacing the
// entire scroll,
// only one line is rewritten.

app.patch("/user/erica", (req, res) => {

    res.sendStatus(200);

});




// ======================================================
// DELETE REQUESTS
// ======================================================

// DELETE removes
// an existing resource.
//
// The kingdom archives
// or removes the record.

app.delete("/user/erica", (req, res) => {

    res.sendStatus(200);

});




// ======================================================
// STARTING THE SERVER
// ======================================================

// app.listen()
//
// Opens the kingdom gates
// and begins listening
// for incoming visitors.

app.listen(port, () => {

    console.log(`Server running on port ${port}.`);

});




// ======================================================
// HTTP STATUS CODES
// ======================================================

// Every server response
// includes a status code.
//
// Common examples:
//
// 200
//     Success.
//
// 201
//     Resource created.
//
// 301
//     Permanent redirect.
//
// 400
//     Bad request.
//
// 401
//     Unauthorized.
//
// 403
//     Forbidden.
//
// 404
//     Not found.
//
// 500
//     Internal server error.




// ======================================================
// COMMON PITFALLS
// ======================================================

// ⚠ Forgetting to install Express.
//
// npm install express


// ⚠ Forgetting to start
// the server.
//
// node index.js
//
// or
//
// nodemon index.js


// ⚠ Using the wrong HTTP method.
//
// GET retrieves.
//
// POST creates.
//
// PUT replaces.
//
// PATCH updates.
//
// DELETE removes.


// ⚠ Forgetting to send
// a response.
//
// Every request should eventually
// receive a response,
// otherwise the browser
// waits indefinitely.




// ======================================================
// BEST PRACTICES
// ======================================================

// ✔ Organize routes logically.


// ✔ Keep route handlers focused
// on a single responsibility.


// ✔ Return meaningful
// HTTP status codes.


// ✔ Use descriptive route names.


// ✔ Test routes using:
//
// Browser
//
// Postman
//
// Thunder Client

// or

// curl




// ======================================================
// QUEST COMPLETE
// ======================================================

// After completing this lesson
// you should understand:
//
// ✓ What Express.js is.
//
// ✓ How to create
// an Express application.
//
// ✓ How routing works.
//
// ✓ The purpose of
// GET, POST, PUT,
// PATCH and DELETE.
//
// ✓ The difference between
// the Request and Response
// objects.
//
// ✓ How to start
// an Express server.
//
// The kingdom now stands ready,
// its gates open to every traveller
// who arrives with an HTTP request.