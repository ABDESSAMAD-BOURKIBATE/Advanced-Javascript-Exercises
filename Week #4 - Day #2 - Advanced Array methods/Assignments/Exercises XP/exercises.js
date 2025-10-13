// Week #4 - Day #2 - Advanced Array Methods
// What you will learn: forEach(), some(), every()

console.log("=== Advanced Array Methods Exercises ===");
console.log("Learning: forEach(), some(), every() methods\n");

// ===================================
// 🎯 ARRAY forEach METHOD
// ===================================
console.log("=".repeat(50));
console.log("🎯 ARRAY forEach METHOD");
console.log("=".repeat(50));

console.log("\n📋 Description:");
console.log("The forEach method calls a function for each element in the array.");
console.log("It executes a callback function on each element.\n");

// Example demonstrations from the lesson
console.log("📝 Examples from lesson:");
const myArray = [2, 3, 4, 5, 6]; 

console.log("Original array:", myArray);

//1st example with arrow function
console.log("\n1️⃣ Basic forEach with arrow function:");
myArray.forEach((number, index) => { 
    console.log(`Number: ${number}, Index: ${index}`);
}); 

//2nd example - modifying array elements
console.log("\n2️⃣ Modifying array with forEach:");
const copyArray = [...myArray]; // Create a copy to demonstrate
copyArray.forEach((number, i, arr) => { 
    arr[i] = arr[i] * 2; 
}); 
console.log("Array after multiplication by 2:", copyArray);

//3rd example with function expression
console.log("\n3️⃣ Using function expression:");
const anotherCopy = [...myArray];
anotherCopy.forEach(function(number, i, arr) { 
    arr[i] = number * 3; 
}); 
console.log("Array after multiplication by 3:", anotherCopy);

// 🎯 EXERCISE: Display only even numbers
console.log("\n" + "*".repeat(30));
console.log("EXERCISE: Display only even numbers");
console.log("*".repeat(30));

const numbers = [10, 11, 12, 15, 20];
console.log("Given array:", numbers);
console.log("Even numbers in the array:");

numbers.forEach(number => {
    if (number % 2 === 0) {
        console.log(`${number} is even`);
    }
});

// ===================================
// 🔍 ARRAY some METHOD
// ===================================
console.log("\n" + "=".repeat(50));
console.log("🔍 ARRAY some METHOD");
console.log("=".repeat(50));

console.log("\n📋 Description:");
console.log("The some() method determines whether at least one element matches the predicate.");
console.log("Returns true if ANY element passes the test, false otherwise.");
console.log("⚡ Stops as soon as it finds a matching element.\n");

// Example demonstrations from the lesson
console.log("📝 Examples from lesson:");
const myArr = [1, 2, 3, 4, 5, 6, 7, 8];
console.log("Test array:", myArr);

//1st example
console.log("\n1️⃣ Check if there's at least one even number:");
const hasEven = myArr.some((value) => { 
    return (value % 2 == 0); 
});
console.log("Result:", hasEven); // true

//2nd example
console.log("\n2️⃣ Check if there's at least one negative number:");
const hasNegative = myArr.some((value) => { 
    return (value < 0); 
});
console.log("Result:", hasNegative); // false

//3rd example - simplified arrow function
console.log("\n3️⃣ Simplified syntax (no return keyword needed):");
const hasNegativeSimple = myArr.some(value => value < 0);
console.log("Result:", hasNegativeSimple); // false

//4th example - with external function
console.log("\n4️⃣ Using external function to demonstrate early termination:");
function isEven(x) {
    console.log(`Checking: ${x}`);
    return (x % 2 == 0);
}
const resultWithFunction = myArr.some((value) => isEven(value));
console.log("Final result:", resultWithFunction);
console.log("Notice: Stopped checking as soon as first even number (2) was found!");

// 🎯 EXERCISE: Check if at least one word starts with 'h'
console.log("\n" + "⭐".repeat(30));
console.log("🎯 EXERCISE: Check if at least one word starts with 'h'");
console.log("⭐".repeat(30));

const words = ["wow", "hey", "bye"];
console.log("Given array:", words);

const startsWithH = words.some(word => word.startsWith('h'));
console.log(`Does at least one word start with 'h'? ${startsWithH ? 'YES' : 'NO'}`);

// Let's also show which word(s) start with 'h'
console.log("Detailed check:");
words.forEach(word => {
    if (word.startsWith('h')) {
        console.log(`"${word}" starts with 'h'`);
    } else {
        console.log(`"${word}" does not start with 'h'`);
    }
});

// ===================================
// ✅ ARRAY every METHOD
// ===================================
console.log("\n" + "=".repeat(50));
console.log("✅ ARRAY every METHOD");
console.log("=".repeat(50));

console.log("\n📋 Description:");
console.log("The every() method determines whether ALL elements match the predicate.");
console.log("Returns true only if ALL elements pass the test.");
console.log("⚡ Stops as soon as it finds a non-matching element.\n");

// Example demonstrations from the lesson
console.log("📝 Examples from lesson:");
console.log("Test array:", myArr);

//1st example
console.log("\n1️⃣ Check if all numbers are positive:");
const allPositive = myArr.every((value) => { 
    return (value > 0); 
});
console.log("Result:", allPositive); // true

//2nd example
console.log("\n2️⃣ Check if all numbers equal 5:");
const allEqualFive = myArr.every(value => value == 5);
console.log("Result:", allEqualFive); // false

//3rd example - with early termination demonstration
console.log("\n3️⃣ Check if no number equals 4 (to show early termination):");
const noFours = myArr.every((value) => { 
    console.log(`Checking: ${value}`);
    return (value != 4); 
});
console.log("Final result:", noFours);
console.log("Notice: Stopped checking as soon as 4 was found!");

// 🎯 EXERCISE: Check if all words start with 'h'
console.log("\n" + "⭐".repeat(30));
console.log("🎯 EXERCISE: Check if all words start with 'h'");
console.log("⭐".repeat(30));

const wordsH = ["hello", "hey", "hola"];
console.log("Given array:", wordsH);

const allStartWithH = wordsH.every(word => word.startsWith('h'));
console.log(`Do all words start with 'h'? ${allStartWithH ? 'YES' : 'NO'}`);

// Let's verify each word
console.log("Detailed verification:");
wordsH.forEach((word, index) => {
    if (word.startsWith('h')) {
        console.log(`Word ${index + 1}: "${word}" starts with 'h'`);
    } else {
        console.log(`Word ${index + 1}: "${word}" does NOT start with 'h'`);
    }
});

// ===================================
// 🎓 ADDITIONAL PRACTICE EXERCISES
// ===================================
console.log("\n" + "=".repeat(50));
console.log("🎓 ADDITIONAL PRACTICE EXERCISES");
console.log("=".repeat(50));

// Practice 1: forEach with complex data
console.log("\n💪 Practice 1: Working with objects using forEach");
const students = [
    { name: "Alice", grade: 85 },
    { name: "Bob", grade: 92 },
    { name: "Charlie", grade: 78 },
    { name: "Diana", grade: 96 }
];

console.log("Student grades:");
students.forEach((student, index) => {
    const status = student.grade >= 80 ? "PASS" : "NEEDS IMPROVEMENT";
    console.log(`${index + 1}. ${student.name}: ${student.grade}% - ${status}`);
});

// Practice 2: some with multiple conditions
console.log("\n💪 Practice 2: Complex some() conditions");
const products = [
    { name: "Laptop", price: 999, inStock: true },
    { name: "Phone", price: 699, inStock: false },
    { name: "Tablet", price: 299, inStock: true }
];

const hasExpensiveInStock = products.some(product => 
    product.price > 500 && product.inStock
);
console.log("Is there an expensive item (>$500) in stock?", hasExpensiveInStock ? "YES" : "NO");

// Practice 3: every with validation
console.log("\n💪 Practice 3: Validation using every()");
const userInputs = ["john@email.com", "jane@gmail.com", "bob@yahoo.com"];
const allValidEmails = userInputs.every(email => email.includes("@"));
console.log("Are all inputs valid email addresses?", allValidEmails ? "YES" : "NO");

// ===================================
// 📊 SUMMARY
// ===================================
console.log("\n" + "=".repeat(50));
console.log("📊 METHODS SUMMARY");
console.log("=".repeat(50));

console.log(`
forEach():
   - Executes a function for EACH element
   - Does NOT return a value (returns undefined)
   - Use for: Side effects, logging, modifying original array

some():
   - Tests if AT LEAST ONE element passes the test
   - Returns: boolean (true/false)
   - Stops early when finds first match
   - Use for: Checking existence, validation

every():
   - Tests if ALL elements pass the test
   - Returns: boolean (true/false)
   - Stops early when finds first non-match
   - Use for: Complete validation, ensuring all conditions met

Key Takeaway:
   Use forEach for actions, some for "any", every for "all"!
`);

console.log("=".repeat(50));
console.log("ALL EXERCISES COMPLETED!");
console.log("=".repeat(50));