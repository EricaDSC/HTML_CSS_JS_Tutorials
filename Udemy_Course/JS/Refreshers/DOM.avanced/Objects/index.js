// ! Objects
//
// Objects allow us to group related data together.
//
// Instead of storing lots of separate variables:
//
// var name = "Timmy";
// var age = 19;
// var hasWorkPermit = true;
//
// We can bundle them into one object representing
// a single real-world thing (a bell boy).

// var bellBoy = {
//     name: "Timmy",
//     age: 19,
//     hasWorkPermit: true,
//     languages: ["French", "English"]
// };

// Object properties are accessed using dot notation.
//
// object.property
//
// Example:
// bellBoy.name
// bellBoy.age

// console.log("Hi, my name is " + bellBoy.name);


// Another object with different properties.
// Objects don't all need to have exactly the same data;
// they simply describe something.

// var houseKeeper = {
//     name: "Jane",
//     cleaningRepetoire: ["bathroom", "lobby", "bedroom"],
//     yearsOfExperience: 2
// };



// ! Constructor Function (Function name capitalised)
//
// Constructor functions are used to create MANY objects
// with the same structure.
//
// Instead of manually writing:
//
// var bellBoy1 = {...}
// var bellBoy2 = {...}
// var bellBoy3 = {...}
//
// We write the blueprint once and reuse it.
//
// By convention, constructor functions begin with
// a capital letter to distinguish them from normal functions.

// function BellBoy(name, age, hasWorkPermit, languages){
//
//     // "this" refers to the new object being created.
//
//     this.name = name;
//     this.age = age;
//     this.hasWorkPermit = hasWorkPermit;
//     this.languages = languages;
// };


// The "new" keyword:
//
// 1. Creates a brand new empty object.
// 2. Sets "this" to refer to that object.
// 3. Runs the constructor function.
// 4. Returns the completed object.

// var bellBoy1 = new BellBoy(
//     "Jimmy",
//     20,
//     true,
//     ["Spanish", "English"]
// );



// Another constructor function.
//
// Notice how both constructors follow the same pattern,
// but they create different kinds of objects.

// function HouseKeeper(name, cleaningRepetoire, yearsOfExperience){
//
//     this.name = name;
//     this.cleaningRepetoire = cleaningRepetoire;
//     this.yearsOfExperience = yearsOfExperience;
// };

// var houseKeeper1 = new HouseKeeper(
//     "Jenny",
//     ["lobby", "restaurant", "pool"],
//     5
// );



// ! Methods
//
// A method is simply a function that belongs to an object.
//
// Properties store information.
// Methods store behaviour.
//
// Think:
//
// Object = noun
// Method = verb

// function BellBoy(name, age, hasWorkPermit, languages){
//
//     this.name = name;
//     this.age = age;
//     this.hasWorkPermit = hasWorkPermit;
//     this.languages = languages;
//
//     // Adding a method.
//
//     // Every BellBoy object created from this constructor
//     // will automatically have a moveSuitcase() function.
//
//     this.moveSuitcase = function(){
//
//         alert("May I take your suitcase?");
//
//         // These are placeholder functions.
//         // In a real application these would contain
//         // the logic for moving the suitcase.
//
//         pickUpSuitcase();
//         move();
//     };
// };

// var bellBoy1 = new BellBoy(
//     "Jamie",
//     20,
//     true,
//     ["Spanish", "English"]
// );



function HouseKeeper(name, cleaningRepetoire, yearsOfExperience){

    // Assign constructor parameters to the object.

    this.name = name;
    this.cleaningRepetoire = cleaningRepetoire;
    this.yearsOfExperience = yearsOfExperience;

    // This method belongs to every HouseKeeper object.

    this.clean = function(){

        alert("House keeping! Cleaning in progress!");

        // Placeholder functions representing
        // tasks that could happen during cleaning.

        // sweep();
        // mop();
        // wipe();
    }
};


// Creating an object from the HouseKeeper blueprint.
//
// houseKeeper1 now has:
//
// Properties:
// - name
// - cleaningRepetoire
// - yearsOfExperience
//
// Methods:
// - clean()

var houseKeeper1 = new HouseKeeper(
    "Joel",
    ["lobby", "restaurant", "pool"],
    5
);


// Example usage:
//
// console.log(houseKeeper1.name);
//
// console.log(houseKeeper1.cleaningRepetoire);
//
// houseKeeper1.clean();
