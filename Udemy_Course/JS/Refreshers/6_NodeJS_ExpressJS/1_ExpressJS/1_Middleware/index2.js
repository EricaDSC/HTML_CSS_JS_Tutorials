// ======================================================
// EXPRESS.JS GRIMOIRE
// CHAPTER III - MORGAN LOGGER
//
// Every great kingdom keeps records.
//
// Before a traveller enters the castle,
// the Royal Scribe records important details:
//
// - Who arrived
// - Which gate they used
// - When they arrived
// - Whether their journey was successful
//
// Morgan is a logging middleware that
// automatically records information about
// incoming HTTP requests.
//
// Topics covered:
//
// - Logging Middleware
// - Morgan
// - Middleware Order
// - Log Formats
// ======================================================



// ======================================================
// SUMMONING OUR SPELLS
// ======================================================

// Express governs the kingdom.

import express from "express";


// Morgan serves as the Royal Scribe.
//
// Every traveller's journey is recorded
// before reaching their destination.

import morgan from "morgan";



// ======================================================
// CREATE THE EXPRESS KINGDOM
// ======================================================

const app = express();


// The castle gate where travellers arrive.

const port = 3000;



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
// Morgan
//
//        ↓
//
// Route Handler
//
//        ↓
//
// Response

app.use(

    morgan("tiny")

);



// ======================================================
// MORGAN FORMATS
// ======================================================

// Morgan includes several built-in
// logging formats.
//
// tiny
//     Minimal information.
//
// common
//     Traditional Apache-style logs.
//
// dev
//     Colourful logs designed
//     for development.
//
// combined
//     Detailed production logs.
//
// Example:
//
// app.use(morgan("dev"));




// ======================================================
// DEFINING A ROUTE
// ======================================================

// When a traveller visits:
//
// http://localhost:3000/
//
// Express matches this route
// and sends a response.

app.get("/", (req, res) => {

    res.send("Hello");

});




// ======================================================
// STARTING THE SERVER
// ======================================================

// Open the kingdom gates
// and begin listening
// for incoming visitors.

app.listen(port, () => {

    console.log(

        `Listening on port ${port}`

    );

});




// ======================================================
// EXAMPLE OUTPUT
// ======================================================

// Visiting:
//
// http://localhost:3000/
//
// Morgan (tiny) might record:
//
// GET / 200 5 - 3.215 ms
//
// Meaning:
//
// GET
//     Request method.
//
// /
//     Requested route.
//
// 200
//     HTTP Status.
//
// 5
//     Response size.
//
// 3.215 ms
//     Time taken
//     to process the request.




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

Morgan

(Royal Scribe)

      │

      ▼

Express Route

      │

      ▼

Response

      │

      ▼

Log Written

*/




// ======================================================
// WHY LOG REQUESTS?
// ======================================================

// Logging helps developers:
//
// ✔ Debug applications.
//
// ✔ Monitor traffic.
//
// ✔ Measure response times.
//
// ✔ Detect unexpected behaviour.
//
// ✔ Troubleshoot production issues.
//
// Think of Morgan as the kingdom's
// official record keeper,
// documenting every visitor's journey.




// ======================================================
// COMMON PITFALLS
// ======================================================

// ⚠ Forgetting to install Morgan.
//
// npm install morgan


// ⚠ Registering Morgan after
// your routes.
//
// Middleware only runs on routes
// that execute after it has been
// registered.


// ⚠ Assuming Morgan changes
// request data.
//
// Morgan only observes
// and records requests.
// It does not modify them.




// ======================================================
// BEST PRACTICES
// ======================================================

// ✔ Register logging middleware
// near the top of your application.


// ✔ Use "dev" during development
// for more readable logs.


// ✔ Consider more detailed formats
// for production environments.


// ✔ Avoid logging sensitive
// information such as passwords,
// authentication tokens,
// or personal data.




// ======================================================
// QUEST COMPLETE
// ======================================================

// After completing this lesson
// you should understand:
//
// ✓ What logging middleware is.
//
// ✓ Why request logging is useful.
//
// ✓ How Morgan records
// incoming requests.
//
// ✓ How middleware executes
// before route handlers.
//
// ✓ How different log formats
// provide different levels
// of detail.
//
// The Royal Scribe now faithfully
// chronicles every traveller's visit,
// ensuring no journey through the
// kingdom goes unrecorded.