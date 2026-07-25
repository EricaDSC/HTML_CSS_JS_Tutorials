// ======================================================
// EXPRESS.JS GRIMOIRE
// MINI QUEST - THE BAND NAME FORGE
//
// A traveller enters the kingdom seeking a legendary
// band name.
//
// Their chosen ingredients:
//
// - A street
// - A pet
//
// are delivered through an HTML form.
//
// The kingdom's middleware interprets the request,
// combines the ingredients, and returns a magical
// band name.
//
// Concepts covered:
//
// - Express server
// - Serving HTML files
// - Form submissions
// - Body parsing
// - Custom middleware
// - Request flow
// ======================================================



// ======================================================
// SUMMONING OUR SPELLS
// ======================================================

// Express provides the framework
// for building our server kingdom.

import express from "express";


// Path utilities help us safely
// locate files on the computer.

import { dirname } from "path";


// Converts module URLs into
// normal file paths.

import { fileURLToPath } from "url";


// Middleware spell.
//
// Translates incoming HTML form data
// into a JavaScript object.

import bodyParser from "body-parser";




// ======================================================
// FINDING OUR CASTLE LOCATION
// ======================================================

// ES Modules do not automatically provide
// __dirname like CommonJS does.
//
// We recreate it manually.

const __dirname = dirname(
    fileURLToPath(import.meta.url)
);




// ======================================================
// CREATE THE KINGDOM
// ======================================================

const app = express();


// Castle entrance.

const port = 3000;



// Temporary storage for the
// generated band name.
//
// ⚠ In a real application this would
// not be stored globally.
//
// This is only for learning.

var bandName = "";




// ======================================================
// FORM DATA TRANSLATOR
// ======================================================

// HTML forms send information
// in URL encoded format.
//
// bodyParser translates:
//
// Form Data
//
// into:
//
// req.body
//
// Example:
//
// {
//     street: "Dragon",
//     pet: "Fluffy"
// }

app.use(

    bodyParser.urlencoded({

        extended: true

    })

);




// ======================================================
// CUSTOM MIDDLEWARE
// THE BAND NAME ALCHEMIST
// ======================================================

// Middleware receives every request
// before it reaches the route.
//
// It has access to:
//
// req
//     Incoming request.
//
// res
//     Response object.
//
// next
//     Continue the request journey.

function bandGenerator(req, res, next) {


    // Inspect the submitted form data.

    console.log(req.body);



    // Combine the user's ingredients.
//
// Example:
//
// street = "Dragon"
// pet = "Fluffy"
//
// Result:
//
// DragonFluffy

    bandName =

        req.body["street"]

        +

        req.body["pet"];



    // Continue the request journey.
//
// Without next(),
// the traveller never reaches
// the destination.

    next();

}



// Register the middleware.
//
// Every request arriving after this
// point passes through the
// Band Name Alchemist.

app.use(bandGenerator);




// ======================================================
// DISPLAY THE FORM
// ======================================================

// GET request.
//
// When a visitor arrives at:
//
// localhost:3000/
//
// show the HTML form.

app.get("/", (req, res) => {


    res.sendFile(

        __dirname + "/public/index.html"

    );


});




// ======================================================
// PROCESS THE FORM
// ======================================================

// POST request.
//
// The user submits the form.
//
// Flow:
//
// HTML Form
//
//      ↓
//
// POST /submit
//
//      ↓
//
// bodyParser
//
//      ↓
//
// bandGenerator middleware
//
//      ↓
//
// Route handler

app.post("/submit", (req, res) => {


    // See submitted information.

    console.log(req.body);



    // Respond with the
    // generated band name.

    res.send(

        `<h1>Your band name is:</h1>
         <h2>${bandName}</h2>`

    );


});




// ======================================================
// START THE SERVER
// ======================================================

// Open the castle gates.

app.listen(port, () => {

    console.log(

        `Listening on port ${port}`

    );

});




// ======================================================
// COMPLETE REQUEST JOURNEY
// ======================================================

/*

                    USER

                     │

                     ▼

              HTML FORM

                     │

                     ▼

              POST /submit

                     │

                     ▼

          bodyParser Middleware

          Converts form data

                     │

                     ▼

       bandGenerator Middleware

       Creates band name

                     │

                     ▼

          Route Handler

          Sends response

                     │

                     ▼

              Browser

*/




// ======================================================
// EXAMPLE
// ======================================================

/*

User enters:

Street:
Shadowfall

Pet:
Dragon

Form submits:

req.body:

{
    street: "Shadowfall",
    pet: "Dragon"
}


Middleware creates:

bandName:

ShadowfallDragon


Browser receives:

Your band name is:

ShadowfallDragon

*/




// ======================================================
// MIDDLEWARE ORDER MATTERS
// ======================================================

// Express executes middleware
// from top to bottom.
//
// Current order:
//
// 1. bodyParser
//
//    Converts form data.
//
//          ↓
//
// 2. bandGenerator
//
//    Uses converted data.
//
//          ↓
//
// 3. Route handler
//
//    Sends response.
//
// If the order changes,
// req.body may not exist yet.




// ======================================================
// COMMON PITFALLS
// ======================================================

// ⚠ Forgetting bodyParser.
//
// req.body becomes undefined.


// ⚠ Forgetting "name"
// attributes in HTML inputs.
//
// Example:
//
// <input name="street">
//
// Without name,
// Express receives nothing.


// ⚠ Forgetting next().
//
// The request gets stuck
// inside middleware.


// ⚠ Using global variables
// for user data.
//
// Multiple users could overwrite
// each other's values.




// ======================================================
// BEST PRACTICES
// ======================================================

// ✔ Keep middleware focused.
//
// One job per function.


// ✔ Validate incoming data.


// ✔ Store user-specific data
// on the request object
// instead of global variables.
//
// Example:
//
// req.bandName = result;


// ✔ Send a response
// for every request.


// ✔ Separate routes,
// middleware, and logic
// as applications grow.




// ======================================================
// QUEST COMPLETE
// ======================================================

// After completing this quest
// you should understand:
//
// ✓ How HTML forms communicate
// with Express.
//
// ✓ How middleware transforms
// incoming requests.
//
// ✓ How bodyParser works.
//
// ✓ How custom middleware
// can create reusable logic.
//
// ✓ How requests travel through
// an Express application.
//
// The Band Name Forge is complete.
// The kingdom can now receive
// messages from travellers,
// transform their offerings,
// and return a personalised
// creation.