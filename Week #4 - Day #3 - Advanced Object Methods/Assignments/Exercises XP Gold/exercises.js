// Exercises XP Gold - Advanced Object Methods

console.log("=== Exercise 1: Print Full Name ===");

// Exercise 1: Print Full Name
// Function with parameter destructuring
function printFullName({first, last}) {
    return `Your full name is ${first} ${last}`;
}

// Test the function
console.log(printFullName({first: 'Elie', last:'Schoppik'}));
// Output: Your full name is Elie Schoppik

console.log("\n=== Exercise 2: Keys and Values ===");

// Exercise 2: Keys and Values
function keysAndValues(obj) {
    // Get keys and sort them alphabetically
    const sortedKeys = Object.keys(obj).sort();
    
    // Get corresponding values in the same order as sorted keys
    const correspondingValues = sortedKeys.map(key => obj[key]);
    
    // Return as array of two arrays
    return [sortedKeys, correspondingValues];
}

// Test the function with provided examples
console.log("Test 1:", keysAndValues({ a: 1, b: 2, c: 3 }));
// Output: [["a", "b", "c"], [1, 2, 3]]

console.log("Test 2:", keysAndValues({ a: "Apple", b: "Microsoft", c: "Google" }));
// Output: [["a", "b", "c"], ["Apple", "Microsoft", "Google"]]

console.log("Test 3:", keysAndValues({ key1: true, key2: false, key3: undefined }));
// Output: [["key1", "key2", "key3"], [true, false, undefined]]

// Additional test with unordered keys
console.log("Test 4 (unordered):", keysAndValues({ z: 26, a: 1, m: 13 }));
// Output: [["a", "m", "z"], [1, 13, 26]]

console.log("\n=== Exercise 3: Counter Class Analysis ===");

// Exercise 3: Counter Class Analysis
class Counter {
  constructor() {
    this.count = 0;
  }

  increment() {
    this.count++;
  }
}

const counterOne = new Counter();
counterOne.increment(); // count becomes 1
counterOne.increment(); // count becomes 2

const counterTwo = counterOne; // counterTwo references the same object as counterOne
counterTwo.increment(); // increments the same object's count to 3

console.log("counterOne.count:", counterOne.count);
// Output: 3

console.log("Analysis:");
console.log("- counterOne is created with count = 0");
console.log("- counterOne.increment() called twice: count = 2");
console.log("- counterTwo = counterOne creates a reference to the same object");
console.log("- counterTwo.increment() increments the same object: count = 3");
console.log("- Both counterOne and counterTwo point to the same Counter instance");
console.log("- Therefore, counterOne.count = 3");