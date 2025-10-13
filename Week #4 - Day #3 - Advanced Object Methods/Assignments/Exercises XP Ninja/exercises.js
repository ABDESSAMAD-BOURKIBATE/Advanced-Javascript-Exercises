// Exercises XP Ninja - Advanced Object Methods

console.log("=== Exercise 1: Bird Class Analysis ===");

// Exercise 1: Bird Class Analysis

class Bird {
  constructor() {
    console.log("I'm a bird. 🦢");
  }
}

class Flamingo extends Bird {
  constructor() {
    console.log("I'm pink. 🌸");
    super();
  }
}

console.log("Creating a new Flamingo instance:");
const pet = new Flamingo();

console.log("\n=== Analysis ===");
console.log("Expected Output:");
console.log("1. 'I'm pink. 🌸'");
console.log("2. 'I'm a bird. 🦢'");

console.log("\nExplanation:");
console.log("- When 'new Flamingo()' is called, the Flamingo constructor executes first");
console.log("- First line in Flamingo constructor: console.log('I'm pink. 🌸')");
console.log("- Second line calls super(), which executes the Bird constructor");
console.log("- Bird constructor executes: console.log('I'm a bird. 🦢')");
console.log("- The order is: child constructor first, then parent via super()");

console.log("\n=== Additional Examples ===");

// Example of what would happen with super() called first
class Bird2 {
  constructor() {
    console.log("I'm a bird (Bird2). 🦅");
  }
}

class Eagle extends Bird2 {
  constructor() {
    super(); // Called first
    console.log("I'm an eagle. 🦅");
  }
}

console.log("\nExample with super() called first:");
const eagle = new Eagle();
// Output: "I'm a bird (Bird2). 🦅" then "I'm an eagle. 🦅"