import express from "express";
import { dirname } from "path";
import { fileURLToPath } from "url";

//https://www.freecodecamp.org/news/var-let-and-const-whats-the-difference/
//const cannot be updated or re-declared, Like let declarations, const declarations can only be accessed within the block they were declared.
const day = new Date();
const app = express();
const port = 3000;
const __dirname = dirname(
    fileURLToPath(import.meta.url)
);
const path = __dirname + "/views";

//let is block scoped
let today = day.getDay();
// var declarations are globally scoped or function/locally scoped. 

// Set EJS as view engine
app.set('view engine', 'ejs');

/* 
Set the views directory to 'views'
 in the current directory
 */
app.set('views', path);
app.get("/", (req, res) => {
    const data = {
        day: today,
        tag_1: "<%= variable %> JS Output",
        tag_2: "<% if/else, console.log, loop %> JS Execute",
        tag_3: "<%- html %> Render as HTML",
        tag_4: "<%% Escape EJS %%> Show <% or %>",
        tag_5: "<%# This is a comment %> Stop Execution, show only as comment on file",
        tag_6: "<%- include('header.ejs') %> Insert another EJS file"
    };
    // Render the EJS template named 'index' and pass the data
    res.render('index', data);
});

app.listen(port, () => {

    console.log(`Server running on port ${port}.`);

});