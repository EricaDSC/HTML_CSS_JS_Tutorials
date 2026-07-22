// ! DOM Intermediate - Advanced
// Note:
//
// This lesson relies on the browser's global `event` object.
//
// In modern JavaScript, a more common pattern is:
//
// function handleClick(event) {
//
// }
//
// and then:
//
// addEventListener("click", handleClick);
//
// because the Event object is passed explicitly rather than
// relying on a global variable. You'll see this approach
// in most modern codebases and frameworks like React.
function handleClick(){
    var audioPath = "sounds/";

    // ! Using Switch
    // A switch statement is useful when comparing one value against
    // multiple possible cases. It can be cleaner than a long chain
    // of if...else if statements.
    //
    // "this.innerText" is used when the function is triggered by
    // clicking one of the drum buttons.
    //
    // "event.code.split("Key")[1].toLowerCase()" is used when the
    // function is triggered by a keyboard event.
    //
    // The || operator means:
    // "Use the first value if it exists, otherwise use the second."
    //
    // Examples:
    // Clicking the W button -> this.innerText = "w"
    // Pressing the W key   -> event.code = "KeyW"
    //
    // "KeyW".split("Key") becomes ["", "W"]
    // Taking index [1] gives "W"
    // toLowerCase() converts it to "w"
    
    switch (this.innerText || event.code.split("Key")[1].toLowerCase()) {
        case "w":
            audioPath = audioPath + "crash.mp3";
            buttonAnimation("w");
            break;

        case "a":
            audioPath = audioPath + "kick-bass.mp3"
            buttonAnimation("a");
            break;

        case "s":
            audioPath = audioPath + "snare.mp3"
            buttonAnimation("s")
            break;

        case "d":
            audioPath = audioPath + "tom-1.mp3"
            buttonAnimation("d");
            break;

        case "j":
            audioPath = audioPath + "tom-2.mp3"
            buttonAnimation("j");
            break;

        case "k":
            audioPath = audioPath + "tom-3.mp3"
            buttonAnimation("k");
            break;

        case "l":
            audioPath = audioPath + "tom-4.mp3"
            buttonAnimation("l")
            break;

        default:
            // Runs if none of the cases match.
            // In this project it simply does nothing.
            break;
    };

    // Create a new HTML Audio object
    // The Audio constructor loads the sound file
    // but does not play it until play() is called.
    var audio = new Audio(audioPath);
    
    // Play the selected sound
    audio.play();

}


// ! Alternative Solution:
//
// Instead of using a switch statement, this version determines
// which drum was clicked by reading its background image.
//
// This demonstrates that there are often multiple valid solutions
// to the same programming problem.
//
// event.currentTarget refers to the element that triggered
// the event listener.
//
// getComputedStyle() retrieves the final CSS values after
// stylesheets have been applied.
//
// The string manipulation removes everything except the
// filename, allowing us to reuse it as the mp3 filename.
//
// Example:
// url(...) -> crash.png -> crash.mp3
//
// This approach is more data-driven because adding a new drum
// only requires matching image and audio filenames.

// const handleClick = (event) => {
//   var url = getComputedStyle(event.currentTarget).backgroundImage;
//
//   var instrument = url.replace(/^.*[\\/]/, '').split('.png"')[0];
//
//   var audioPath = "sounds/" + instrument + ".mp3";
//
//   console.log(audioPath);
//
//   var audio = new Audio(audioPath);
//
//   audio.play();
// }


var allButtons = document.querySelectorAll(".drum");

// querySelectorAll() returns a NodeList containing
// every element with the class "drum".
//
// This lets us attach the same event listener
// to every drum button instead of writing
// seven separate addEventListener() calls.

for (var i = 0; i < allButtons.length; i++){

    // addEventListener() registers a callback function.
    //
    // Notice we pass "handleClick" WITHOUT parentheses.
    // If we wrote handleClick(), it would execute immediately
    // instead of waiting for the click.
    //
    // The browser stores the function and calls it later
    // when the event actually happens.

    allButtons[i].addEventListener("click", handleClick);

};


// ! Callbacks
//
// A callback is simply a function passed to another function
// to be executed later.
//
// JavaScript is event-driven, meaning much of our code waits
// for user interactions like clicks, key presses, scrolling,
// form submissions, etc.
//
// addEventListener() is one of the most common examples of callbacks.

document.addEventListener("keydown", (event) => {

    // Whenever ANY key is pressed,
    // the browser creates a KeyboardEvent object.
    //
    // We use information from that object (event.code)
    // to determine which drum sound to play.

    handleClick();
});


// Uncomment to inspect everything available
// on the KeyboardEvent object.
//
// Useful properties include:
// event.key
// event.code
// event.altKey
// event.ctrlKey
// event.shiftKey

document.addEventListener("keydown", function(event){
    console.log(event);
});


// This listener logs every mouse click event.
//
// Open DevTools and click around the page to inspect
// the MouseEvent object.
//
// Useful properties include:
// event.target       -> element clicked
// event.clientX/Y    -> mouse position
// event.type         -> "click"
// event.currentTarget -> element the listener is attached to

document.addEventListener("click", function(event){
    console.log(event);
});

// function anotherAddEventListener(typeOfEvent, callback){
//     //Detect Event Code...

//     var eventThatHappened = {
//         eventType: "keydown",
//         key:"KeyW",
//         durationOfKeydown:2,
//     };
//     if (eventThatHappened.eventType === typeOfEvent){
//         callback(eventThatHappened);
//     };
// }

function buttonAnimation(currentKey){
   // Select the button whose class
   // matches the pressed key.
   //
   // Example:
   //
   // currentKey = "w"
   //
   // becomes
   //
   // ".w"
   var activeButton =  document.querySelector("."+ currentKey);


   // Add the "pressed" CSS class.
   //
   // This immediately changes the
   // button's appearance.
   activeButton.classList.add("pressed");

   // setTimeout() waits a specified
   // number of milliseconds before
   // executing its callback.
   //
   // 100 milliseconds = 0.1 seconds.

   setTimeout(function(){
        // Remove the class so the button
        // returns to its original appearance.
    activeButton.classList.remove("pressed");
   },100);


}