// ======================================================
// JavaScript Control Flow
//
// This lesson introduces:
// - Random numbers
// - Decision making (if/else)
// - Comparison operators
// - Arrays
// - Loops (while & for)
//
// Together, these allow our programs to react to
// different situations instead of always doing
// the exact same thing.
// ======================================================



// ======================================================
// Math.random()
// ======================================================
//
// Math.random() returns a random decimal
// between 0 (inclusive) and 1 (exclusive).
//
// Examples:
//
// 0.12345
// 0.98765
// 0.00031
//
// Because it never reaches 1,
// we multiply it by a range and
// round it down to get whole numbers.

// var n = Math.random();

// Convert decimal into an integer
// between 1 and 100.
//
// Math.floor() removes the decimal part.
//
// Example:
//
// 0.56 * 100 = 56
// floor(56) = 56
// +1 = 57

// n = Math.floor(n * 100) + 1;


// Example data.
//
// Later these would come from user input.

// var name1 = "Erica";
// var name2 = "Vasco";

// console.log(
//     name1 +
//     " and " +
//     name2 +
//     " have a " +
//     n +
//     "% compatibility"
// );



//
// ======================================================
// Control Flow
// ======================================================
//
// if/else allows our program to choose
// between different paths depending
// on whether a condition is true.
//
// if (condition) {
//     code
// } else {
//     different code
// }

// if (n > 70) {
//
//     console.log(...);
//
// } else {
//
//     console.log(...);
//
// }



// ======================================================
// Comparison Operators
// ======================================================
//
// ==   equal (performs type coercion)
//
// ===  strict equality
//      compares BOTH value AND type
//
// !=   not equal
//
// !==  strict not equal
//
// >    greater than
//
// >=   greater than or equal
//
// <    less than
//
// <=   less than or equal
//
// &&   AND
//      Both conditions must be true.
//
// ||   OR
//      Only one condition must be true.
//
// !    NOT
//      Reverses a boolean value.
//
// Modern JavaScript generally prefers
// === and !== over == and !=
// because they avoid unexpected
// type conversions.



// Multiple independent conditions.
//
// These are evaluated separately.

// if (n > 70) {
//
// }

// if (n > 30 && n <= 70) {
//
// }

// if (n <= 30) {
//
// }



// ======================================================
// BMI Challenge
// ======================================================
//
// A practical example of using
// if statements to categorise data.
//
// The function calculates BMI,
// then returns a different message
// depending on the result.
//
// Notice that a variable is created
// first, then updated based on
// the conditions before being returned.



// ======================================================
// Leap Year Challenge
// ======================================================
//
// Demonstrates combining
// mathematical operators with
// logical operators.
//
// % checks divisibility.
//
// Example:
//
// year % 4 === 0
//
// means:
//
// "Is the year evenly divisible by 4?"
//
// This challenge reinforces
// breaking a complex problem
// into logical conditions.



// ======================================================
// Arrays
// ======================================================
//
// Arrays store multiple values
// inside a single variable.
//
// Indexes begin at 0.
//
// Example:
//
// ["apple","banana","pear"]
//
// Index:
//
// 0        1        2

// var eggBox = [1,2,3,4,5,"apples"];


// Common array methods:
//
// .length
// Number of items.
//
// .includes()
// Returns true or false.
//
// .push()
// Adds an item to the end.
//
// .pop()
// Removes the last item.


// Example:
//
// Guest list checker.
//
// Arrays are perfect for storing
// collections of related data.


// ======================================================
// FizzBuzz
// ======================================================
//
// FizzBuzz is one of the most common
// beginner programming exercises.
//
// It teaches:
//
// - condition ordering
// - modulo (%)
// - arrays
// - variables
//
// Notice that:
//
// count % 3 === 0 && count % 5 === 0
//
// MUST be checked first.
//
// Otherwise numbers like 15
// would match the first condition
// and never reach FizzBuzz.



// ======================================================
// Random Array Selection
// ======================================================
//
// Arrays and Math.random()
// work well together.
//
// names.length gives us
// the size of the array.
//
// Math.random()
// chooses a random index.
//
// This is a common pattern used in:
//
// - games
// - quizzes
// - flashcards
// - random quote generators
// - random image galleries



// ======================================================
// While Loops
// ======================================================
//
// while loops continue running
// while a condition remains true.
//
// while(condition){
//
//     code
//
// }
//
// Important:
//
// If the condition never changes,
// the loop never ends.
//
// This is called an infinite loop.



// Example:
//
// Count from 1 to 2.


// Rewriting FizzBuzz
// using a while loop.
//
// Here, count is updated manually
// inside the loop.
//
// Forgetting:
//
// count++;
//
// would create an infinite loop.



// ======================================================
// 99 Bottles Challenge
// ======================================================
//
// Demonstrates:
//
// - loops
// - conditionals
// - variables changing over time
//
// Notice how
//
// numberOfBottles--
//
// slowly moves the loop
// toward its stopping condition.



// ======================================================
// For Loops
// ======================================================
//
// for loops are ideal when
// we already know how many
// times something should repeat.
//
// Structure:
//
// for(initialisation;
//     condition;
//     update)
//
// {
//     code
// }
//
// Example:
//
// for(var i = 0; i < 5; i++)
//
// This reads:
//
// Start i at 0.
//
// Keep going while i < 5.
//
// Increase i after every iteration.



// FizzBuzz rewritten
// using a for loop.
//
// Compare this to the while loop.
//
// Notice how the counting logic
// is all contained inside
// the for statement itself.



// ======================================================
// Fibonacci Challenge
// ======================================================
//
// The Fibonacci sequence:
//
// 0
// 1
// 1
// 2
// 3
// 5
// 8
// 13
// ...
//
// Every number after the first two
// is the sum of the previous two.
//
// Fibonacci[i]
//
// equals
//
// Fibonacci[i-1] + Fibonacci[i-2]
//
// This challenge combines:
//
// - arrays
// - loops
// - indexing
// - conditionals
//
// into one problem.