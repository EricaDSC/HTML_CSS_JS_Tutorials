// !=== Love Calculator Math.random()

// var n = Math.random();
// n = Math.floor(n * 100) + 1;

// var name1 = "Erica" //you'd use prompt for this but we're not hooking up to html yet
// var name2 = "Vasco"

// console.log(name1 + " and " + name2 + " have a " + n + "% compability")

// !=== Control Flow - If/Else Statements

// if (n > 70) {
//     console.log("YAAY," + name1 + " and " + name2 + " have a " + n + "% compability")
// }else{
//     console.log("My Condolences," + name1 + " and " + name2 + " have a " + n + "% compability")

// }

// !=== Comparators

// === is equal to
// !== is not equal to
// > greater than
// >= greater or equal
// < less than
// <= less or equal
// && and
// || or
// ! not

// if (n > 70) {
//     console.log("YAAY," + name1 + " and " + name2 + " have a " + n + "% compability")
// }

// if (n > 30 && n <=70) {
//     console.log("MID connection," + name1 + " and " + name2 + " have a " + n + "% compability")
// }

// if (n <=30 ){
//     console.log("My Condolences," + name1 + " and " + name2 + " have a " + n + "% compability")
// }

// function bmiCalculator (weight, height) {
//     var interpretation = ""
//     var bmi = Math.floor(weight/(height*height))
//     if (bmi < 18.5) {
//         interpretation = "Your BMI is " + bmi +", so you are underweight."
//     };
    
//     if (bmi >= 18.5 && bmi <= 24.9) {
//         interpretation = "Your BMI is " + bmi +", so you have a normal weight."
//     };
    
    
//     if (bmi > 24.9) {
//         interpretation = "Your BMI is " + bmi +", so you are overweight."
//     };
//     return interpretation;
// };


// bmiCalculator(90.4,1.67);

// function isLeap(year) {
    
// /**************Don't change the code above****************/    
    
//     //Write your code here.    
//     var leap = "";
//     if (year % 4 === 0 && year % 400 === 0 && year % 100 === 0){
//         leap = "Leap year."
//     }else{ 
//         leap = "Not leap year."
        
//     };
//     if (year % 4 === 0 && year % 100 !== 0){
//         leap = "Leap year."
//     }else{ 
//         leap = "Not leap year."
        
//     };
//     return leap;

// /**************Don't change the code below****************/    

// }

// !=== Arrays

// var eggBox = [1,2,3,4,5, "apples"];
// eggBox[2];
// eggBox.length;
// eggBox.includes("apples");
// eggBox.push("egg");
// eggBox.pop();

// var guestList = ["Erica", "Vasco"];
// var name = "Bonita";
// if (guestList.includes(name)){
//     console.log("Welcome " + name)
// }else{
//     console.log("BEEP BEEP BEEP! guest " + name + " is not allowed!")
// };

// var output = [];
// var count = 1;
// function fizzBuzz(){
//     var entry = ""
//     if(count%3 === 0 && count%5 === 0){
//         entry = "FizzBuzz"
//     }else if(count%3 === 0){
//         entry = "Fizz"
//     }else if(count%5 === 0){
//         entry = "Buzz"
//     }else{
//         entry = count
//     }
//     output.push(entry);
//     count++;
//     console.log(output);
// };

// fizzBuzz(count);

// function whosPaying(names) {
    
// /******Don't change the code above*******/
    
//     //Write your code here.
//     var n = Math.random();
//     n = Math.floor(n * names.length);
//     var message = names[n] + " is going to buy lunch today!";
//     return message;
    
// /******Don't change the code below*******/    
// }

// var payers = ["Angela", "Ben", "Jenny", "Michael", "Chloe"];
// console.log(whosPaying(payers));

// !=== While Loops
// fizzBuzz(count);

// var i = 1;
// while(i<2){
//     console.log(i);
//     i++;
// };

// var output = [];
// var count = 1;
// function fizzBuzz(){
//     while(count<=100){
//         var entry = ""
//         if(count%3 === 0 && count%5 === 0){
//             entry = "FizzBuzz"
//         }else if(count%3 === 0){
//             entry = "Fizz"
//         }else if(count%5 === 0){
//             entry = "Buzz"
//         }else{
//             entry = count
//         }
//         output.push(entry);
//         count++;
//     };

//     console.log(output);
// };
// fizzBuzz(count);

// var numberOfBottles = 99
// while (numberOfBottles > 0) {
//     var bottleWord = "bottle";
//     if (numberOfBottles === 1) {
//         bottleWord = "bottles";
//     } 
//     console.log(numberOfBottles + " " + bottleWord + " of beer on the wall");
//     console.log(numberOfBottles + " " + bottleWord + " of beer,");
//     console.log("Take one down, pass it around,");
//     numberOfBottles--;
//     if (numberOfBottles === 0){
//         console.log("No more bottles of beer on the wall.");
//     }else{
//         console.log(numberOfBottles + " " + bottleWord + " of beer on the wall.");
//     }

// }

// !=== For Loops
// //  start  end    change
// for(i=0;   i<2;   i++){
//      //do something
// }

// for(i=0;   i<2;   i++){
//     console.log(i)
// };

// var output = [];

// function fizzBuzz(){
//     for(var count = 1;count<=100; count++){
//         var entry = ""
//         if(count%3 === 0 && count%5 === 0){
//             entry = "FizzBuzz"
//         }else if(count%3 === 0){
//             entry = "Fizz"
//         }else if(count%5 === 0){
//             entry = "Buzz"
//         }else{
//             entry = count
//         }
//         output.push(entry);
//     };

//     console.log(output);
// };
// fizzBuzz();

// !=== Fibonacci Challenge

//Where n is the number of items in the sequence.
// function fibonacciGenerator (n) {
// //Do NOT change any of the code above 👆
    
//     //Write your code here:
//     var fibonacci = [];
//     for(var i = 0; i <= n-1; i++){

//         if(i === 0 || i === 1){
//             fibonacci.push(i);
//         }else{
            
//             fibonacci.push(fibonacci[i-1] + fibonacci[i-2]);
//         }
        
//     };
//     console.log(fibonacci);
//     return fibonacci;
    
    
//     //Return an array of fibonacci numbers starting from 0.
    
// //Do NOT change any of the code below 👇
// }

// fibonacciGenerator(10);

