// 🌟 Exercise 1 : Scope
// Instructions: Analyse the code below, and predict what will be the value of a in all the following functions.

console.log("=== Exercise 1: Scope Analysis ===");

// #1
function funcOne() {
    let a = 5;
    if(a > 1) {
        a = 3;
    }
    console.log(`inside the funcOne function ${a}`);
    // alert(`inside the funcOne function ${a}`); // Uncomment to test
}

// #1.1 - run in the console:
// funcOne()
// Prediction: The value of a will be 3 inside funcOne function
// Explanation: a is declared with let and assigned 5, then the condition (a > 1) is true, so a is reassigned to 3

// #1.2 What will happen if the variable is declared with const instead of let?
// Prediction: TypeError will occur when trying to reassign a = 3
// Explanation: const variables cannot be reassigned after declaration

// Test Exercise 1.1
console.log("Testing Exercise 1.1:");
funcOne();

// #2 - Using block scope to avoid variable redeclaration
{
    let a = 0;
    function funcTwo() {
        a = 5;
    }

    function funcThree() {
        console.log(`inside the funcThree function ${a}`);
        // alert(`inside the funcThree function ${a}`); // Uncomment to test
    }

    // #2.1 - run in the console:
    // funcThree() - Prediction: a will be 0 (global variable value)
    // funcTwo()   - This will change global a from 0 to 5
    // funcThree() - Prediction: a will be 5 (modified global variable)
    // Explanation: funcTwo modifies the global variable a, so funcThree will see the updated value

    // #2.2 What will happen if the variable is declared with const instead of let?
    // Prediction: TypeError will occur in funcTwo when trying to reassign a
    // Explanation: const variables cannot be reassigned

    // Test Exercise 2.1
    console.log("Testing Exercise 2.1:");
    funcThree(); // Should show 0
    funcTwo();
    funcThree(); // Should show 5
}

//#3
function funcFour() {
    window.a = "hello";
}

function funcFive() {
    console.log(`inside the funcFive function ${a}`);
    // alert(`inside the funcFive function ${a}`); // Uncomment to test
}

// #3.1 - run in the console:
// funcFour() - This creates a global property a with value "hello"
// funcFive() - Prediction: a will be "hello"
// Explanation: window.a creates a global variable accessible as just 'a'

// Test Exercise 3.1
console.log("Testing Exercise 3.1:");
funcFour();
funcFive();

//#4 - Using block scope to avoid variable redeclaration
{
    let a = 1;
    function funcSix() {
        let a = "test";
        console.log(`inside the funcSix function ${a}`);
        // alert(`inside the funcSix function ${a}`); // Uncomment to test
    }

    // #4.1 - run in the console:
    // funcSix() - Prediction: a will be "test"
    // Explanation: Local variable a shadows the global variable a due to function scope

    // #4.2 What will happen if the variable is declared with const instead of let?
    // Prediction: No difference in behavior, a will still be "test"
    // Explanation: const vs let doesn't matter here since we're not reassigning the variable

    // Test Exercise 4.1
    console.log("Testing Exercise 4.1:");
    funcSix();
}

//#5 - Using block scope to avoid variable redeclaration
{
    let a = 2;
    if (true) {
        let a = 5;
        console.log(`in the if block ${a}`);
        // alert(`in the if block ${a}`); // Uncomment to test
    }
    console.log(`outside of the if block ${a}`);
    // alert(`outside of the if block ${a}`); // Uncomment to test

    // #5.1 - run the code in the console
    // Prediction: First alert shows 5, second alert shows 2
    // Explanation: Block scope creates a new variable a inside the if block, outside the block the original a is unchanged

    // #5.2 What will happen if the variable is declared with const instead of let?
    // Prediction: Same behavior - first alert shows 5, second shows 2
    // Explanation: const vs let doesn't change block scoping behavior when not reassigning

    console.log("Testing Exercise 5.1 - Block scope:");
}

console.log("\n" + "=".repeat(50));
console.log("=== Exercise 2 : Ternary operator ===");

// Original function
function winBattle(){
    return true;
}

// Transform to arrow function
const winBattleArrow = () => true;

// Create experiencePoints variable with ternary operator
const experiencePoints = winBattleArrow() ? 10 : 1;

// Console.log the experiencePoints variable
console.log('Experience Points:', experiencePoints); // Output: 10

console.log("\n" + "=".repeat(50));
console.log("=== Exercise 3 : Is it a string ? ===");

// Arrow function to check if value is a string
const isString = (value) => typeof value === 'string';

// Test the function
console.log('isString("hello"):', isString('hello')); // true
console.log('isString([1, 2, 4, 0]):', isString([1, 2, 4, 0])); // false

console.log("\n" + "=".repeat(50));
console.log("=== Exercise 4 : Find the sum ===");

// One line arrow function that returns sum of two numbers
const sum = (a, b) => a + b;

// Test the function
console.log('sum(5, 3):', sum(5, 3)); // 8

console.log("\n" + "=".repeat(50));
console.log("=== Exercise 5 : Kg and grams ===");

// First, use function declaration and invoke it
function kgToGrams(kg) {
    return kg * 1000;
}
console.log('kgToGrams(2):', kgToGrams(2)); // 2000

// Then, use function expression and invoke it
const kgToGramsExpression = function(kg) {
    return kg * 1000;
};
console.log('kgToGramsExpression(3):', kgToGramsExpression(3)); // 3000

// Difference: Function declarations are hoisted, function expressions are not
// Finally, use a one line arrow function and invoke it
const kgToGramsArrow = kg => kg * 1000;
console.log('kgToGramsArrow(4):', kgToGramsArrow(4)); // 4000

console.log("\n" + "=".repeat(50));
console.log("=== Exercise 6 : Fortune teller ===");

// Self invoking function with 4 arguments
(function(children, partnerName, location, jobTitle) {
    const sentence = `You will be a ${jobTitle} in ${location}, and married to ${partnerName} with ${children} kids.`;
    document.body.innerHTML += `<p class="fortune-message">${sentence}</p>`;
    console.log('Fortune:', sentence);
})(2, "Sarah", "New York", "Software Developer");

console.log("\n" + "=".repeat(50));
console.log("=== Exercise 7 : Welcome ===");

// Self invoking function for welcoming user
(function(userName) {
    const navbar = document.getElementById('navbar');
    if (navbar) {
        const welcomeDiv = document.createElement('div');
        welcomeDiv.innerHTML = `
            <span>Welcome ${userName}!</span>
            <img src="https://via.placeholder.com/40x40/007bff/ffffff?text=${userName[0]}" 
                 alt="${userName}'s profile" 
                 style="width: 40px; height: 40px; border-radius: 50%; margin-left: 10px;">
        `;
        welcomeDiv.style.display = 'flex';
        welcomeDiv.style.alignItems = 'center';
        welcomeDiv.style.padding = '10px';
        welcomeDiv.className = 'welcome-message';
        navbar.appendChild(welcomeDiv);
        console.log(`Welcome message added for ${userName}`);
    }
})('John');

console.log("\n" + "=".repeat(50));
console.log("=== Exercise 8 : Juice Bar ===");

// Part I: Basic nested functions
console.log("Part I: Basic nested functions");
function makeJuice(size) {
    function addIngredients(ingredient1, ingredient2, ingredient3) {
        const sentence = `The client wants a ${size} juice, containing ${ingredient1}, ${ingredient2}, ${ingredient3}.`;
        document.body.innerHTML += `<p class="juice-message">${sentence}</p>`;
        console.log(sentence);
    }
    
    // Invoke the inner function ONCE inside the outer function
    addIngredients('apple', 'banana', 'orange');
}

// Invoke the outer function in the global scope
makeJuice('large');

console.log("\nPart II: Enhanced juice bar with ingredients array");
// Part II: Enhanced juice bar with ingredients array
function makeJuiceAdvanced(size) {
    // Create an empty array named ingredients
    const ingredients = [];
    
    // addIngredients function receives 3 ingredients and pushes them into the ingredients array
    function addIngredients(ingredient1, ingredient2, ingredient3) {
        ingredients.push(ingredient1, ingredient2, ingredient3);
    }
    
    // displayJuice function displays the sentence with all ingredients
    function displayJuice() {
        const sentence = `The client wants a ${size} juice, containing ${ingredients.join(', ')}.`;
        document.body.innerHTML += `<p class="juice-message">${sentence}</p>`;
        console.log(sentence);
    }
    
    // Invoke addIngredients function TWICE (client wants 6 ingredients)
    addIngredients('apple', 'banana', 'orange');
    addIngredients('mango', 'pineapple', 'kiwi');
    
    // Invoke displayJuice function once
    displayJuice();
}

// Invoke the makeJuiceAdvanced function in the global scope
makeJuiceAdvanced('medium');

console.log("\n" + "=".repeat(50));
console.log("=== All Exercises Completed! ===");
console.log("Check the webpage for DOM manipulation results and console for function outputs.");