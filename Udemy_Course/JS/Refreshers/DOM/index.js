// Document Object Method
var heading = document.firstElementChild.lastElementChild.firstElementChild;

heading.innerHTML = "Good Bye";
heading.style.color = "red";

document.querySelector("input").click();

var thirdLi = document.querySelectorAll("li")[2]; //select last list item

thirdLi.innerText = "I changed";

var byTag = document.getElementsByTagName("li");

byTag[0].style.color = "green";

byTag.length; //how many in the array

var byId = document.getElementById("title");

byId.innerHTML = "I was found by Id";

var listAnchor = document.querySelector("li a");

listAnchor.style.color = "orange";

var button = document.querySelector("button");

button.style.backgroundColor = "cyan";

// Separation of concerns, keeping style in css file
button.classList.add("invisible");
button.classList.remove("invisible");
button.classList.toggle("invisible");

// heading.classList.add("huge");
// heading.innerHTML = "<em> Using Inner HTML </em>";

// listAnchor.getAttribute("href");
listAnchor.setAttribute("href", "https://bing.com");
