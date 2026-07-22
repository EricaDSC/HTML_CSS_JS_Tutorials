// ======================================================
// JavaScript Basics
//
// This lesson introduces the core building blocks of
// JavaScript that almost every program is built from.
//
// Topics covered:
// - Variables
// - Strings
// - Numbers
// - Operators
// - Functions
// - Parameters
// - Return values
// ======================================================


// Variable swapping
//
// Variables are named containers for storing values.
//
// Sometimes we need to swap the contents of two variables.
// Since assigning one variable overwrites its previous value,
// we temporarily store one value in a third variable.

// function test() {
//     var a = "3";
//     var b = "8";

// /***********Do not change the code above 👆*******/

//     var c = b;   // Save the value of b
//     b = a;       // Replace b with a
//     a = c;       // Restore original b into a

// /***********Do not change the code below 👇*******/

//     console.log("a is " + a);
//     console.log("b is " + b);
// }



// =================================================
// String Concatenation
// =================================================

// The + operator joins strings together.
// This is called concatenation.

// console.log("hello" + " world");

// Variables can also be concatenated.

// var message = "Hello";
// var name = "Erica";

// console.log(message + " " + name);


// Strings have built-in properties.
//
// .length returns the number of characters.

// console.log(name.length);


// Practical example:
//
// Count the number of characters typed
// and calculate how many remain.

// var tweet = prompt("Write your tweet: ");

// var tweetCharCount = tweet.length;

// var remaining = 280 - tweetCharCount;

// console.log(
//     "You have written " +
//     tweetCharCount +
//     " characters, you have " +
//     remaining +
//     " left"
// );



// =================================================
// slice()
// =================================================

// slice(start, end)
//
// Returns part of a string.
//
// The ending index is NOT included.
//
// Example:
//
// "Hello"
// 01234
//
// slice(0,2)
// returns "He"

// var tweet = "...";

// var slicedTweet = tweet.slice(0,140);

// console.log("Full tweet: " + tweet);
// console.log("Sliced tweet: " + slicedTweet);



// =================================================
// String Methods
// =================================================

// Strings have many built-in methods.
//
// toUpperCase()
// converts every letter to uppercase.

// var name = "Erica";

// var nameUpper = name.toUpperCase();

// name = nameUpper;

// console.log(name);


// Combining multiple string methods.
//
// Goal:
//
// "erica"
//
// becomes
//
// "Erica"

// var name = "erica";

// var nameLength = name.length;

// Take the first character.
//// Convert it to uppercase.
// var firstLetter = name.slice(0,1).toUpperCase();

// Get the remaining letters.
//// slice(1) would also work.
//// The end index is optional.
// var remainingLetters = name.slice(1, nameLength + 1);

// Combine both strings.
// name = firstLetter + remainingLetters;

// console.log("Howdy, " + name);



// =================================================
// Numbers & Operators
// =================================================

// Modulo (%) returns the remainder
// after division.
//
// 45 ÷ 2 = 22 remainder 1
//
// console.log(45 % 2);


// Parentheses control the order
// of mathematical operations.

// var cost = 3 + (5 * 2);

// console.log(cost);


// Example calculation.
//
// Convert dog years to human years.

// var dogAge = 3;

// var humanAge = ((dogAge - 2) * 4) + 21;

// console.log(
//     "Your dog is " +
//     humanAge +
//     " years old in human years"
// );


// Increment and assignment operators.
//
// These are shorthand versions
// of common mathematical operations.

// var x = 5;

// x++;   // x = x + 1
// x += 2;
// x--;
// x -= 2;
// x *= 2;
// x /= 2;



// =================================================
// Functions
// =================================================

// Functions group reusable code together.
//
// Instead of repeating the same code,
// write it once and call it whenever needed.

// function getMilk(){
//
//     console.log("Leave House");
//     ...
//
// }

// Execute the function.
//
// getMilk();



// =================================================
// Functions with Input (Parameters)
// =================================================

// Parameters allow functions to receive data.
//
// money is a parameter.
//
// The value passed when calling the function
// is called an argument.

// function getMilk(money) {

// Math.floor()
// rounds DOWN to the nearest integer.
//
// Example:
//
// Math.floor(3.9)
// returns 3

//     var bottles = Math.floor(money / 1.5);

//     ...
//
//     console.log(
//         "I can buy " +
//         bottles +
//         " bottles with $" +
//         money
//     );
//
// }

// Argument:
//
// getMilk(15);



// Another example.
//
// Functions can perform calculations
// using the values passed into them.

// function lifeInWeeks(age) {
//
//     var yearsLeft = 90 - age;
//     var weeksLeft = yearsLeft * 52;
//     var monthsLeft = yearsLeft * 12;
//     var daysLeft = yearsLeft * 365;
//
//     console.log(
//         "You have " +
//         daysLeft +
//         " days, " +
//         weeksLeft +
//         " weeks, and " +
//         monthsLeft +
//         " months left."
//     );
//
// }

// lifeInWeeks(31);



// =================================================
// Functions with Output (Return Values)
// =================================================

// return sends a value back
// to wherever the function was called.
//
// Unlike console.log(),
// return allows the result
// to be reused later.

// function getMilk(money){
//
//     return money % 1.5;
//
// }

// console.log(getMilk(5));



// Breaking problems into smaller functions.
//
// Instead of one huge function,
// create several smaller ones
// with a single responsibility.
//
// This makes code easier to:
//
// - understand
// - debug
// - reuse
// - test

// function calcBottles(startingMoney, costPerBottle){
//
//     var numberOfBottles =
//         Math.floor(startingMoney / costPerBottle);
//
//     return numberOfBottles;
//
// }


// Main function.
//
// Notice how it delegates work
// to helper functions.

// function getMilk(money, costPerBottle){
//
//     ...
//
//     console.log(
//         "buy " +
//         calcBottles(money, costPerBottle) +
//         " bottles of milk"
//     );
//
//     ...
//
//     return calcChange(money, costPerBottle);
//
// }


// Helper function.
//
// Single responsibility:
//
// Calculate remaining change.

// function calcChange(startingMoney, costPerBottle){
//
//     var change =
//         startingMoney % costPerBottle;
//
//     return change;
//
// }


// Returned values can be used
// inside other expressions.

// console.log(
//     "Hello there, here is your " +
//     getMilk(5,1.5) +
//     " change"
// );



// =================================================
// Practice Problem
// =================================================

// Build a reusable BMI calculator.
//
// Inputs:
// - weight
// - height
//
// Output:
// - BMI

// function bmiCalculator(weight, height){
//
//     var bmiCalc =
//         Math.floor(weight / (height * height));
//
//     console.log(bmiCalc);
//
//     return bmiCalc;
//
// }

// var bmi = bmiCalculator(90.4,1.67);