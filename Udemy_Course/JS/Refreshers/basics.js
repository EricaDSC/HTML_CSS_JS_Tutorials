// function test() {
//     var a = "3";
//     var b = "8";
    
// /***********Do not change the code above 👆*******/
// //Write your code on lines 7 - 9:
//     var c = b;
//     b = a;
//     a = c;

    
// /***********Do not change the code below 👇*******/

//     console.log("a is " + a);
//     console.log("b is " + b);
// }

// =================================================

// ======== Concat
// console.log("hello" + " world");

// var message = "Hello";
// var name = "Erica";

// console.log(message + " " + name);

// console.log(name.length);

// var tweet = prompt("Write your tweet: ");
// var tweetCharCount = tweet.length;
// var remaining = 280 - tweetCharCount;
// console.log("You have written " + tweetCharCount + " characters, you have " + remaining + " left");

// ======== Slice

// var tweet = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin a tellus elit. Proin id leo imperdiet, ornare lacus eu, porta justo. Duis tempor aliquet nisi. In condimentum eu lorem nec pharetra. Fusce imperdiet leo in purus tempor vestibulum. Maecenas scelerisque a mauris ac porta. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Maecenas non neque ac lorem pharetra hendrerit. Morbi vel efficitur dolor, a pulvinar tortor. Pellentesque a sem vehicula, egestas dolor quis, fringilla justo.";

// var slicedTweet = tweet.slice(0,140);

// console.log("Full tweet: " + tweet);
// console.log("Sliced tweet: " + slicedTweet);

//======== toUpperCase()
// var name = "Erica";
// var nameUpper = name.toUpperCase();

// name = nameUpper;
// console.log(name);

// var name = "erica";
// var nameLength = name.length;
// var firstLetter = name.slice(0,1).toUpperCase();
// var remainingLetters = name.slice(1, (nameLength + 1));
// name = firstLetter + remainingLetters;
// console.log("Howdy, " + name );

//======== Numbers: Modulo

// console.log(45 % 2);
// var cost = 3 + (5*2);
// console.log(cost);

// var dogAge = 3;
// var humanAge = ((dogAge - 2) * 4) + 21;
// console.log("Your dog is " + humanAge + " years old in human years");

// var x = 5;
// x++; // x = x + 1
// x+=2; // x = x + 2
// x--; // x = x - 1
// x-=2; // x = x - 2
// x*=2; // x = x * 2
// x/=2; // x = x / 2

//======== Functions

// function getMilk(){
//     console.log("Leave House")
//     console.log("Get in the Car")
//     console.log("Start the Car")
//     console.log("Drive")
//     console.log("Enter Grocery Store Parking Lot")
//     console.log("Park the Car")
//     console.log("Turn off the Car")
//     console.log("Leave the Car")
//     console.log("Enter the Store")
//     console.log("Buy Milk")
//     console.log("Leave the Store")
//     console.log("Get in the Car")
//     console.log("Start the Car")
//     console.log("Drive")
//     console.log("Enter your driveway")
//     console.log("Turn off the Car")
//     console.log("Leave the Car")
//     console.log("Enter the house")
// };

// getMilk();

// // Functions with input
// function getMilk(money) {
//   var bottles = Math.floor(money / 1.5); //round down
//   console.log("leaveHouse");
//   console.log("moveRight");
//   console.log("moveRight");
//   console.log("moveUp");
//   console.log("moveUp");
//   console.log("moveUp");
//   console.log("moveUp");
//   console.log("moveRight");
//   console.log("moveRight");
// //   console.log("buy "+ bottles + " bottles of Milk, cost is $" + cost)
//   console.log("I can buy " + bottles + " with $" + money)
//   console.log("moveLeft");
//   console.log("moveLeft");
//   console.log("moveDown");
//   console.log("moveDown");
//   console.log("moveDown");
//   console.log("moveDown");
//   console.log("moveLeft");
//   console.log("moveLeft");
//   console.log("enterHouse");
// }

// getMilk(15);

// function lifeInWeeks(age) {
    
// /************Don't change the code above************/    
    
//     var yearsLeft = 90 - age
//     var weeksLeft = yearsLeft * 52
//     var monthsLeft = yearsLeft * 12
//     var daysLeft = yearsLeft * 365
    
//     console.log("You have " + daysLeft + " days, " + weeksLeft + " weeks, and " + monthsLeft + " months left.")
    
    
    
    
// }

// lifeInWeeks(31)


// Functions with output

// function getMilk(money){
//     return money % 1.5;
// }
// console.log(getMilk(5))

// function calcBottles(startingMoney, costPerBottle) {
//   var numberOfBottles = Math.floor(startingMoney / costPerBottle); 

//   return numberOfBottles
// };

// function getMilk(money, costPerBottle) {
//   console.log("leaveHouse");
//   console.log("moveRight");
//   console.log("moveRight");
//   console.log("moveUp");
//   console.log("moveUp");
//   console.log("moveUp");
//   console.log("moveUp");
//   console.log("moveRight");
//   console.log("moveRight");
//   console.log("buy " + calcBottles(money,costPerBottle) + " bottles of milk")
//   console.log("moveLeft");
//   console.log("moveLeft");
//   console.log("moveDown");
//   console.log("moveDown");
//   console.log("moveDown");
//   console.log("moveDown");
//   console.log("moveLeft");
//   console.log("moveLeft");
//   console.log("enterHouse");

//   return calcChange(money, costPerBottle)

// };
// function calcChange(startingMoney, costPerBottle){
//     var change = startingMoney % costPerBottle
//     return change
// }

// console.log("Hello there, here is your " + getMilk(5, 1.5) + " change")

// function bmiCalculator(weight, height){
//     var bmiCalc = Math.floor(weight/(height*height))
//     console.log(bmiCalc)
//     return bmiCalc
// };

// var bmi = bmiCalculator(90.4, 1.67);

