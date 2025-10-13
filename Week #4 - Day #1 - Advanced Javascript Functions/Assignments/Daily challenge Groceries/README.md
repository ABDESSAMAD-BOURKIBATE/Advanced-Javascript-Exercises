# 🛒 Daily Challenge: Groceries

## What You Will Learn
- **Objects** - Working with complex data structures
- **Reference and Value** - Understanding how JavaScript handles different data types  
- **Arrow Functions** - Modern ES6 function syntax
- **forEach Method** - Array iteration techniques

## Challenge Overview

This challenge demonstrates the fundamental difference between **Pass By Value** and **Pass By Reference** in JavaScript using a groceries shopping scenario.

## 🎯 Tasks Completed

### 1. displayGroceries() Function
- ✅ Created arrow function that displays fruits using forEach method
- ✅ Iterates through the groceries.fruits array
- ✅ Console logs each fruit individually

### 2. cloneGroceries() Function  
- ✅ Created comprehensive function demonstrating value vs reference behavior
- ✅ Shows how primitive types (strings) are copied by value
- ✅ Shows how objects are copied by reference
- ✅ Includes detailed explanations for each behavior

## 🔍 Key Concepts Demonstrated

### Pass By Value (Primitives)
```javascript
let user = client;  // Creates a COPY
client = "Betty";   // Original changes, copy remains unchanged
```

**Result**: `user` still contains "John" while `client` becomes "Betty"

### Pass By Reference (Objects)
```javascript
let shopping = groceries;  // Creates a REFERENCE
groceries.totalPrice = "35$";  // Changes affect both variables
```

**Result**: Both `shopping` and `groceries` show the updated price

## 📊 Test Results

The challenge demonstrates:
- ✅ String variables create independent copies (Pass By Value)
- ✅ Object variables share the same memory location (Pass By Reference)  
- ✅ Changes to object properties affect all references
- ✅ Nested objects also follow reference behavior

## 🚀 How to Run

1. Open `index.html` in a web browser
2. Click "Run Challenge" to execute the code
3. Check console output for detailed explanations
4. View the webpage for formatted results

## 📁 Files Created

- `challenge.js` - Main challenge implementation
- `index.html` - Interactive webpage with styled output
- `README.md` - This documentation file

## ⏰ Duration
Approximately 40 minutes

## 🌟 Difficulty
⭐ Beginner level

## 🔑 Key Takeaways

1. **Primitive types** (string, number, boolean, null, undefined, symbol) are **copied by value**
2. **Objects** (arrays, objects, functions) are **copied by reference**  
3. Understanding this concept is crucial for avoiding bugs in JavaScript applications
4. Always be mindful when "copying" objects - you might be creating a reference instead!

---

**Remember to push to GitHub!** 🚀