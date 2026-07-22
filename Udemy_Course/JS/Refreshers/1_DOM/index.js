// ======================================================
// Document Object Model (DOM)
//
// The DOM is the browser's representation of an HTML page.
// It converts the HTML into a tree of JavaScript objects,
// allowing us to read and modify the page dynamically.
//
// HTML:
// <html>
//   <head>...</head>
//   <body>
//      <h1>Hello</h1>
//   </body>
// </html>
//
// becomes:
//
// document
// └── html
//     ├── head
//     └── body
//          └── h1
//
// Every HTML element becomes an object that JavaScript
// can interact with.
// ======================================================


// Document Object Method

// Navigate through the DOM tree.
//
// document
//   -> firstElementChild (<html>)
//   -> lastElementChild (<body>)
//   -> firstElementChild (<h1>)
//
// Although this works, it's generally harder to read than
// querySelector() and is rarely used in modern code.

var heading = document.firstElementChild.lastElementChild.firstElementChild;


// innerHTML changes the HTML contained inside an element.
//
// Because it interprets HTML tags, this can completely
// replace the contents of the element.
//
// Example:
// "<em>Hello</em>" becomes italic text.

heading.innerHTML = "Good Bye";


// Accessing the style property allows JavaScript
// to apply inline CSS directly to an element.
//
// Note:
// CSS properties written with hyphens become camelCase.
//
// CSS:
// background-color
//
// JavaScript:
// backgroundColor

heading.style.color = "red";


// querySelector() returns the FIRST element matching
// a CSS selector.
//
// It accepts the same selectors you would write in CSS.
//
// Examples:
// "h1"
// ".container"
// "#title"
// "input"

document.querySelector("input").click();


// querySelectorAll() returns a NodeList containing
// every matching element.
//
// Since it's array-like, we can access items by index.
//
// JavaScript arrays start at index 0.

var thirdLi = document.querySelectorAll("li")[2];


// innerText changes only the visible text.
//
// Unlike innerHTML, HTML tags are treated as plain text.

thirdLi.innerText = "I changed";


// getElementsByTagName() returns an HTMLCollection
// containing every element with the specified tag.
//
// Unlike querySelectorAll(), HTMLCollections are "live",
// meaning they update automatically if the DOM changes.

var byTag = document.getElementsByTagName("li");


// Access the first list item.

byTag[0].style.color = "green";


// HTMLCollections have a length property
// just like arrays.

byTag.length;


// getElementById() finds an element by its unique id.
//
// IDs should only appear once per page.

var byId = document.getElementById("title");

byId.innerHTML = "I was found by Id";


// CSS selectors can be chained.
//
// "li a"
// means:
// "Find an <a> that is inside an <li>."

var listAnchor = document.querySelector("li a");

listAnchor.style.color = "orange";


// Selecting another element.

var button = document.querySelector("button");

button.style.backgroundColor = "cyan";


// ======================================================
// Separation of Concerns
//
// Rather than changing lots of styles in JavaScript,
// it's better practice to define styles in CSS and
// simply add or remove classes.
//
// HTML = Structure
// CSS = Presentation
// JavaScript = Behaviour
//
// This keeps code cleaner and easier to maintain.
// ======================================================


// Adds the CSS class if it doesn't already exist.

button.classList.add("invisible");


// Removes the CSS class.

button.classList.remove("invisible");


// Toggles between adding and removing the class.
//
// Very useful for:
// - menus
// - dropdowns
// - dark mode
// - modals
// - accordions

button.classList.toggle("invisible");


// We can also change HTML directly.

// heading.classList.add("huge");

// heading.innerHTML = "<em>Using Inner HTML</em>";


// ======================================================
// HTML Attributes
//
// Attributes are values defined in HTML.
//
// Example:
//
// <a href="https://google.com">
//
// href is an attribute.
//
// JavaScript allows us to read or change attributes.
// ======================================================


// Read an attribute.
//
// Returns:
// "https://..."

 // listAnchor.getAttribute("href");


// Change an attribute.
//
// Clicking the link will now navigate to Bing
// instead of its original destination.

listAnchor.setAttribute("href", "https://bing.com");