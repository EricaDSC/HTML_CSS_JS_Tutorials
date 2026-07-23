// ! JQUERY REFRESHER
// Your spellbook for manipulating the DOM with jQuery.

// $() or jQuery()
// Select an element and cast a jQuery "spell" on it.
$("h1").css("color", "blue");

// Same as:
document.querySelector("h1").style.color = "blue";


// ! Selecting Elements

// Selects every <button> on the page.
// Since we're using a CSS selector, every matching button joins our party.
console.log($("button"));


// ! Manipulating Styles

// Add a CSS class (equip a new enchantment).
// $("h1").addClass("big-title");

// Add multiple classes (stack enchantments).
$("h1").addClass("big-title margin-50");

// Remove a class (dispel an enchantment).
// $("h1").removeClass("big-title");

// Remove multiple classes.
// $("h1").removeClass("big-title margin-50");

// Check whether an enchantment is currently active.
console.log($("h1").hasClass("margin-50"));


// ! Manipulating Text

// Replace the visible text inside the selected element(s).
$("h1").text("Not a Title");
$("button").text("CLICK ME");

// Replace the HTML inside the selected element(s).
// Unlike .text(), HTML tags are rendered.
$("button").html("<em>CLICK ME</em>");


// ! Manipulating Attributes

// Read the value of an attribute.
console.log($("a").attr("href"));

// Change the value of an attribute.
$("a").attr("href", "www.bing.com");


// ! Adding Event Listeners

// When the h1 is clicked, cast a color-changing spell.
$("h1").click(function () {
    $("h1").css("color", "yellow");
});

// Every button can trigger the same spell.
// $("button").click(function () {
//     $("h1").css("color", "purple");
// });

// Listen for keyboard input inside an input field.
$("input").keypress(function (event) {
    console.log(event);
});

// Listen for key presses anywhere in the document.
$(document).keypress(function (event) {
    $("h1").text(event.key);
});

// Trigger a spell when the cursor hovers over the h1.
$("h1").on("mouseover", function () {
    $("h1").css("color", "red");
});

// Add an event listener to one specific button from the group.
// (The first adventurer in the party.)
$("button").eq(0).on("click", function () {
    console.log("First button clicked!");
});

// Equivalent shortcut.
$("button").first().on("click", function () {
    console.log("First button clicked!");
});


// ! Adding and Removing Elements

// Summon a new element before the target.
$("h1").before("<button>before</button>");

// Summon a new element after the target.
$("h1").after("<button>after</button>");

// Insert an element immediately after the opening tag.
$("h1").prepend("<button>prepend</button>");

// Insert an element immediately before the closing tag.
$("h1").append("<button>append</button>");

// Remove every button from the page (banish them).
$("button").remove();


// ! Website Animations

// Hide the selected element.
$("button").click(function () {
    $("h1").hide();
});

// Toggle visibility.
$("button").click(function () {
    $("h1").toggle();
});

// Fade out.
$("button").click(function () {
    $("h1").fadeOut();
});

// Fade in.
$("button").click(function () {
    $("h1").fadeIn();
});

// Toggle fade.
$("button").click(function () {
    $("h1").fadeToggle();
});

// Slide upward.
$("button").click(function () {
    $("h1").slideUp();
});

// Slide downward.
$("button").click(function () {
    $("h1").slideDown();
});

// Toggle slide.
$("button").click(function () {
    $("h1").slideToggle();
});

// Animate numeric CSS properties only.
$("button").click(function () {
    $("h1").animate({
        opacity: 0.5,
        margin: "20%"
    });
});

// Chain multiple animations.
// Each spell resolves before the next one begins.
$("button").click(function () {
    $("h1")
        .slideUp()
        .slideDown()
        .animate({
            opacity: 0.5,
            margin: "20%"
        });
});