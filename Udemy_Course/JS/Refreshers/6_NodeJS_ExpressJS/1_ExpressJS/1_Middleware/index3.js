// ======================================================
// EXPRESS.JS GRIMOIRE
// CHAPTER IV - CUSTOM MIDDLEWARE
//
// Not every enchantment must come from
// another wizard's spellbook.
//
// Sometimes the kingdom requires
// a custom guardian tailored to its
// own needs.
//
// Custom middleware allows us to write
// our own functions that execute before
// a request reaches its destination.
//
// Topics covered:
//
// - Creating Middleware
// - The next() Function
// - Request Logging
// - Middleware Pipeline
// ======================================================



// ======================================================
// SUMMONING EXPRESS
// ======================================================

// Express governs our kingdom
// and routes incoming travellers.

import express from "express";



// ======================================================
// CREATE THE EXPRESS KINGDOM
// ======================================================

// Create a new Express application.

const app = express();


// The castle gate where visitors arrive.

const port = 3000;



// ======================================================
// CUSTOM MIDDLEWARE
// ======================================================

// Middleware is simply a JavaScript function.
//
// Every traveller must first pass
// through this checkpoint before
// continuing deeper into the kingdom.
//
// Middleware receives three arguments:
//
// req
//     The incoming request.
//
// res
//     The outgoing response.
//
// next
//     A function that passes the traveller
//     to the next checkpoint.

function logger(req, res, next) {

    // Record the HTTP method.
    //
    // Examples:
    //
    // GET
    // POST
    // PUT
    // PATCH
    // DELETE

    console.log(
        "Request method:",
        req.method
    );


    // Record the requested route.

    console.log(
        "Request URL:",
        req.url
    );


    // Allow the request to continue.
    //
    // Without next(),
    // the traveller remains trapped
    // at the checkpoint,
    // never reaching the destination.

    next();

}



// ======================================================
// REGISTERING MIDDLEWARE
// ======================================================

// app.use()
//
// Registers middleware.
//
// Middleware executes in the order
// it is registered.
//
// Incoming Request
//
//        ↓
//
// Custom Logger
//
//        ↓
//
// Route Handler
//
//        ↓
//
// Response

app.use(logger);




// ======================================================
// DEFINING A ROUTE
// ======================================================

// When a visitor arrives at:
//
// http://localhost:3000/
//
// Express first executes
// the middleware,
// then the route handler.

app.get("/", (req, res) => {

    res.send("Hello");

});




// ======================================================
// STARTING THE SERVER
// ======================================================

// Open the kingdom gates
// and begin accepting visitors.

app.listen(port, () => {

    console.log(
        `Listening on port ${port}`
    );

});




// ======================================================
// REQUEST JOURNEY
// ======================================================

/*

Traveller

      │

      ▼

HTTP Request

      │

      ▼

Custom Logger

      │

      ▼

Logs:

GET

/

      │

      ▼

next()

      │

      ▼

Route Handler

      │

      ▼

Response

*/




// ======================================================
// WHAT DOES next() DO?
// ======================================================

// next() tells Express:
//
// "I'm finished.
// Pass this request to the next
// middleware or route."
//
// If next() is omitted:
//
// Request
//
//      │
//
//      ▼
//
// Middleware
//
//      │
//
//      ✖
//
// The request stops here.
//
// The browser waits indefinitely
// because Express never reaches
// a route handler or sends a response.




// ======================================================
// CUSTOM vs THIRD-PARTY MIDDLEWARE
// ======================================================

// Custom Middleware
//
// ✔ Built specifically
// for your application.
//
// ✔ Great for:
//
// - Logging
// - Authentication
// - Validation
// - Timing
// - Permissions
//
// Third-Party Middleware
//
// ✔ Built by the community.
//
// Examples:
//
// Morgan
//     Logging
//
// body-parser
//     Form parsing
//
// Helmet
//     Security
//
// CORS
//     Cross-origin requests




// ======================================================
// COMMON PITFALLS
// ======================================================

// ⚠ Forgetting next().
//
// The request becomes stuck
// inside the middleware.


// ⚠ Registering middleware
// after your routes.
//
// Middleware only affects
// requests that execute after
// it has been registered.


// ⚠ Accidentally sending
// multiple responses.
//
// A request should usually receive
// only one response.




// ======================================================
// BEST PRACTICES
// ======================================================

// ✔ Keep middleware focused
// on a single responsibility.


// ✔ Give middleware
// descriptive names.


// ✔ Register global middleware
// near the top of your application.


// ✔ Use middleware to avoid
// repeating code across routes.


// ✔ Log useful information,
// but avoid printing sensitive
// user data in production.




// ======================================================
// QUEST COMPLETE
// ======================================================

// After completing this lesson
// you should understand:
//
// ✓ What custom middleware is.
//
// ✓ Why middleware executes
// before route handlers.
//
// ✓ What req, res,
// and next represent.
//
// ✓ Why next() is essential.
//
// ✓ How to create reusable
// middleware functions.
//
// You have forged your first
// custom enchantment.
// The kingdom's gatekeepers now
// serve according to rules of
// your own design.