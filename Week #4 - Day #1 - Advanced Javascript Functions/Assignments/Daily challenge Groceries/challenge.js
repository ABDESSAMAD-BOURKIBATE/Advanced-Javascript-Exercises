// 🌟 Daily Challenge: Groceries - Pass By Value & Pass By Reference
// What You will learn: Objects, Reference and Value

console.log("=== Daily Challenge: Groceries ===");
console.log("Learning: Objects, Reference and Value\n");

// Given object and client
let client = "John";

const groceries = {
    fruits : ["pear", "apple", "banana"],
    vegetables: ["tomatoes", "cucumber", "salad"],
    totalPrice : "20$",
    other : {
        paid : true,
        meansOfPayment : ["cash", "creditCard"]
    }
}

console.log("Initial state:");
console.log("Client:", client);
console.log("Groceries:", groceries);
console.log("\n" + "-".repeat(50) + "\n");

// 1. Create an arrow function named displayGroceries that console.logs the 3 fruits using forEach
const displayGroceries = () => {
    console.log("=== Display Groceries Function ===");
    console.log("Fruits in the groceries:");
    groceries.fruits.forEach(fruit => {
        console.log(`- ${fruit}`);
    });
    console.log();
}

// Test displayGroceries function
displayGroceries();

// 2. Create cloneGroceries arrow function
const cloneGroceries = () => {
    console.log("=== Clone Groceries Function ===");
    
    // Create a variable named user that is a copy of the client variable
    let user = client;
    console.log("Before changes:");
    console.log("Client:", client);
    console.log("User:", user);
    
    // Change the client variable to "Betty"
    client = "Betty";
    console.log("\nAfter changing client to 'Betty':");
    console.log("Client:", client);
    console.log("User:", user);
    console.log("Question: Will we also see this modification in the user variable?");
    console.log("Answer: NO - Because strings are primitive types (pass by value)");
    console.log("Explanation: user contains a COPY of the original client value, not a reference to it.\n");
    
    // Create a variable named shopping that is equal to the groceries variable
    let shopping = groceries;
    console.log("Shopping object created (reference to groceries):");
    console.log("Shopping === groceries:", shopping === groceries);
    
    // Change the value of the totalPrice key to 35$
    console.log("\nChanging totalPrice to '35$'...");
    groceries.totalPrice = "35$";
    console.log("Groceries totalPrice:", groceries.totalPrice);
    console.log("Shopping totalPrice:", shopping.totalPrice);
    console.log("Question: Will we also see this modification in the shopping object?");
    console.log("Answer: YES - Because objects are passed by reference");
    console.log("Explanation: shopping and groceries point to the same object in memory.\n");
    
    // Change the value of the paid key to false
    console.log("Changing paid status to false...");
    groceries.other.paid = false;
    console.log("Groceries paid status:", groceries.other.paid);
    console.log("Shopping paid status:", shopping.other.paid);
    console.log("Question: Will we also see this modification in the shopping object?");
    console.log("Answer: YES - Because objects (including nested objects) are passed by reference");
    console.log("Explanation: Both shopping and groceries reference the same object structure.\n");
    
    console.log("Final state comparison:");
    console.log("groceries === shopping:", groceries === shopping);
    console.log("groceries.other === shopping.other:", groceries.other === shopping.other);
}

// Invoke the cloneGroceries function
console.log("-".repeat(50));
cloneGroceries();

console.log("-".repeat(50));
console.log("=== Summary of Pass By Value vs Pass By Reference ===");
console.log("✅ PASS BY VALUE (Primitives: string, number, boolean, null, undefined, symbol):");
console.log("   - Creates a COPY of the value");
console.log("   - Changes to the copy don't affect the original");
console.log("   - Example: let user = client (string)");
console.log();
console.log("✅ PASS BY REFERENCE (Objects: arrays, objects, functions):");
console.log("   - Creates a REFERENCE to the same memory location");
console.log("   - Changes through any reference affect the original object");
console.log("   - Example: let shopping = groceries (object)");
console.log();
console.log("🎯 Key Takeaway:");
console.log("   Primitive types are copied, Objects are referenced!");