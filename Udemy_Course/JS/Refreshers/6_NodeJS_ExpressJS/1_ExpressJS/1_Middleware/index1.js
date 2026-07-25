// ======================================================
// EXPRESS.JS GRIMOIRE
// CHAPTER II - MIDDLEWARE & BODY PARSER
//
// Before a traveller can speak to the kingdom,
// they must first pass through the gatekeepers.
//
// Middleware acts as a series of helpful enchantments
// that inspect, transform, or prepare every incoming
// request before it reaches its final destination.
//
// This lesson introduces:
//
// - Middleware
// - body-parser
// - Parsing HTML Form Data
// - req.body
// ======================================================



// ======================================================
// SUMMONING OUR SPELLS
// ======================================================

// Express is the kingdom itself.

import express from "express";


// Utilities for locating files
// regardless of operating system.

import { dirname } from "path";
import { fileURLToPath } from "url";


// Body Parser is a middleware spell.
//
// It translates incoming form data
// into a JavaScript object that our
// application can understand.

import bodyParser from "body-parser";



// ======================================================
// DETERMINE THE CURRENT FOLDER
// ======================================================

// ES Modules do not provide __dirname.
//
// We recreate it using:
//
// fileURLToPath()
// dirname()

const __dirname = dirname(
    fileURLToPath(import.meta.url)
);



// ======================================================
// CREATE THE EXPRESS KINGDOM
// ======================================================

const app = express();


// The castle gate where visitors arrive.

const port = 3000;



// ======================================================
// MIDDLEWARE
// ======================================================

// Middleware sits between:
//
// Incoming Request
//
//        ↓
//
//   Middleware
//
//        ↓
//
// Route Handler
//
// Think of middleware as the
// castle gatekeeper.
//
// Every traveller passes through
// the gate before entering the city.
//
// Middleware can:
//
// ✔ Read requests
//
// ✔ Modify requests
//
// ✔ Authenticate users
//
// ✔ Log activity
//
// ✔ Parse incoming data
//
// ✔ Reject unwanted visitors



// ======================================================
// BODY PARSER
// ======================================================

// HTML forms send data in a format
// that Express cannot automatically
// understand.
//
// body-parser translates that data
// into a JavaScript object.
//
// Without this middleware:
//
// req.body
//
// would be:
//
// undefined

app.use(

    bodyParser.urlencoded({

        extended: true

    })

);


// urlencoded()
//
// Parses data sent from HTML forms.
//
// extended: true
//
// Allows richer objects and nested data.
//
// For simple forms,
// beginners can simply remember:
//
// "Turn form data into req.body."




// ======================================================
// SERVING THE WEBPAGE
// ======================================================

// When a visitor reaches:
//
// http://localhost:3000/
//
// send the HTML page.

app.get("/", (req, res) => {

    res.sendFile(

        __dirname + "/public/index.html"

    );

});




// ======================================================
// HANDLING FORM SUBMISSIONS
// ======================================================

// The HTML form sends a POST request.
//
// Because body-parser has already
// translated the form,
// the submitted values are now
// available inside:
//
// req.body

app.post("/submit", (req, res) => {

    console.log(req.body);

});




// ======================================================
// EXAMPLE
// ======================================================

// HTML

/*

<input
    name="firstName"
>

<input
    name="lastName"
>

*/

// If the user enters:
//
// Erica
// Stormwind
//
// req.body becomes:

/*

{

    firstName: "Erica",

    lastName: "Stormwind"

}

*/




// ======================================================
// REQUEST JOURNEY
// ======================================================

/*

Traveller

      │

      ▼

HTML Form

      │

      ▼

POST Request

      │

      ▼

Body Parser

      │

      ▼

req.body

      │

      ▼

Route Handler

*/




// ======================================================
// COMMON PITFALLS
// ======================================================

// ⚠ Forgetting middleware.
//
// req.body will be undefined.


// ⚠ Forgetting the form's
// name attribute.
//
// Example:
//
// <input name="email">
//
// Without name,
// nothing is submitted.


// ⚠ Forgetting to use
// method="POST"
// in the HTML form.


// ⚠ Forgetting to send
// a response.
//
// Every request should eventually
// receive a response.
//
// For example:
//
// res.send("Success!");




// ======================================================
// BEST PRACTICES
// ======================================================

// ✔ Register middleware
// before your routes.


// ✔ Give form inputs
// meaningful names.


// ✔ Validate user input
// before using it.


// ✔ Keep middleware focused
// on a single responsibility.


// ✔ Log requests during development,
// but avoid logging sensitive
// information such as passwords.




// ======================================================
// MODERN EXPRESS
// ======================================================

// body-parser is still widely used
// and you'll often encounter it
// in older tutorials.
//
// Modern versions of Express include
// this functionality by default.
//
// Instead of:
//
// app.use(
//     bodyParser.urlencoded({
//         extended: true
//     })
// );
//
// you can now write:
//
// app.use(
//     express.urlencoded({
//         extended: true
//     })
// );




// ======================================================
// QUEST COMPLETE
// ======================================================

// After completing this lesson
// you should understand:
//
// ✓ What middleware is.
//
// ✓ Why middleware executes
// before route handlers.
//
// ✓ How HTML forms send data.
//
// ✓ Why req.body is initially
// undefined.
//
// ✓ How body-parser translates
// form data into JavaScript objects.
//
// ✓ Why middleware should be
// registered before routes.
//
// The kingdom's gatekeeper can now
// understand every scroll delivered
// by travelling adventurers.