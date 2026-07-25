// ======================================================
// NODE.JS GRIMOIRE
//
// Welcome to the realm beyond the browser.
//
// JavaScript normally casts its spells inside a web browser.
// Node.js allows us to cast those same spells directly
// on our computer.
//
// This opens the door to:
//
// - File systems
// - Servers
// - Databases
// - Command Line Tools
// - Build Tools
// - APIs
//
// Topics covered:
//
// - Running JavaScript with Node.js
// - Native Node Modules
// - NPM (Node Package Manager)
// - Third-party Packages
// - CommonJS
// - ES Modules
// ======================================================



// ======================================================
// RUNNING NODE.JS
// ======================================================

// Navigate (cd) into your project folder.
//
// Example:
//
// cd javascript-grimoire
//

// Execute a JavaScript file.
//
// node index.js

// Unlike browser JavaScript,
// no HTML page is required.

// console.log("Hello from Node!");



// ======================================================
// NODE NATIVE MODULES
// ======================================================

// Node includes many built-in modules.
//
// Think of these as spells already
// included in every wizard's toolkit.
//
// Documentation:
//
// https://nodejs.org/docs/latest/api/

// Import the File System module.
//
// CommonJS syntax:
//
// require(module)

// const fs = require("fs");



// ======================================================
// WRITING FILES
// ======================================================

// writeFile()

// Creates a new file
// or replaces an existing one.

// Parameters:
//
// filename
// content
// callback

// fs.writeFile(
//     "message.txt",
//     "Howdy",
//     (err) => {
//
//         if (err) throw err;
//
//         console.log("File has been saved!");
//
//     }
// );



// ======================================================
// READING FILES
// ======================================================

// readFile()

// Reads the contents of a file.

// Parameters:
//
// file path
// encoding
// callback

// fs.readFile(
//     "./message.txt",
//     "utf8",
//     (err, data) => {
//
//         if (err) throw err;
//
//         console.log(data);
//
//     }
// );



// ======================================================
// NPM
// ======================================================

// NPM stands for:
//
// Node Package Manager.
//
// Think of NPM as the Grand Library.
//
// Instead of writing every spell yourself,
// you can borrow spells written by other developers.


// Create a package.json file.
//
// package.json describes:
//
// - Project name
// - Version
// - Scripts
// - Dependencies
//
// Command:
//
// npm init


// Install a package.
//
// npm install sillyname

// or

// npm i sillyname



// ======================================================
// COMMONJS MODULES
// ======================================================

// Older Node.js projects commonly use
// CommonJS imports.

// var generateName = require("sillyname");

// Generate a random silly name.

// var sillyName = generateName();

// console.log(
//     `My name is ${sillyName}`
// );

// Example:
//
// My name is Leadshift Coyote



// ======================================================
// ES MODULES (MODERN JAVASCRIPT)
// ======================================================

// Modern JavaScript uses
// ES Modules (ESM).

// Install the package.
//
// npm i superheroes


// Import only the function we need.

import { randomSuperhero } from "superheroes";


// Generate a random superhero.

const name = randomSuperhero();


// Display the result.

console.log(`My name is ${name}`);

// Example:
//
// My name is Warlock



// ======================================================
// COMMONJS vs ES MODULES
// ======================================================

// CommonJS

// const fs = require("fs");


// ES Modules

// import { randomSuperhero } from "superheroes";


// Modern JavaScript generally prefers
// ES Modules because they:
//
// ✔ are standardized
// ✔ support tree-shaking
// ✔ work in browsers
// ✔ improve tooling support



// ======================================================
// COMMON PITFALLS
// ======================================================

// ⚠ Forgetting to run:
//
// npm init
//
// before installing packages.


// ⚠ Mixing require() and import
// in the same project.


// ⚠ Forgetting to install
// dependencies.
//
// npm install


// ⚠ Forgetting to add:
//
// "type": "module"
//
// to package.json when using
// ES Modules in Node.js.



// ======================================================
// BEST PRACTICES
// ======================================================

// ✔ Install only the packages
// you actually need.


// ✔ Read package documentation
// before using a library.


// ✔ Keep dependencies updated.


// ✔ Use descriptive file names.


// ✔ Never commit node_modules
// to Git.
//
// Instead, commit:
//
// package.json
// package-lock.json



// ======================================================
// QUEST COMPLETE
// ======================================================

// After completing this lesson
// you should understand:
//
// ✓ What Node.js is.
//
// ✓ How to execute JavaScript
//   outside the browser.
//
// ✓ How to use Node's built-in modules.
//
// ✓ How to install packages using npm.
//
// ✓ The difference between
//   CommonJS and ES Modules.
//
// ✓ How to import and use
//   third-party libraries.