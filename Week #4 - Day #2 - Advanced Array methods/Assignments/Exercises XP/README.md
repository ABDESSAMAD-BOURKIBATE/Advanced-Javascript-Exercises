# Week #4 - Day #2 - Advanced Array Methods

## What You Will Learn

- **Array methods**: `forEach()`, `some()`, `every()`
- **Callback functions** and their practical applications
- **Early termination** concepts in array methods
- **When to use** each method for optimal performance

## Learning Objectives

- **forEach()** - Execute a function for each array element  
- **some()** - Test if at least one element passes a condition  
- **every()** - Test if all elements pass a condition  
- **Performance optimization** through early termination  
- **Practical applications** in real-world scenarios  

## Method Overview

### Array forEach Method

The `forEach` method calls a function for each element in the array. It's perfect for side effects like logging, DOM manipulation, or modifying external variables.

**Syntax:**
```javascript
array.forEach((element, index, array) => {
    // Execute code for each element
});
```

**Key Points:**
- Executes callback for **every** element
- Returns `undefined`
- Cannot be stopped early
- Modifies original array if needed

### Array some Method

The `some()` method determines whether **at least one** element matches the given predicate.

**Syntax:**
```javascript
const result = array.some(element => condition);
```

**Key Points:**
- Returns `boolean` (true/false)
- **Early termination** - stops as soon as first match is found
- Returns `false` only if **no** elements match
- Use for existence checks

### Array every Method

The `every()` method determines whether **all** elements match the predicate.

**Syntax:**
```javascript
const result = array.every(element => condition);
```

**Key Points:**
- Returns `boolean` (true/false)
- **Early termination** - stops as soon as first non-match is found
- Returns `true` only if **all** elements match
- Use for validation checks

## Exercises Completed

### Exercise 1: forEach() - Display Even Numbers
```javascript
const numbers = [10, 11, 12, 15, 20];
numbers.forEach(number => {
    if (number % 2 === 0) {
        console.log(`${number} is even`);
    }
});
```

### Exercise 2: some() - Check Word Starting with 'h'
```javascript
const words = ["wow", "hey", "bye"];
const startsWithH = words.some(word => word.startsWith('h'));
console.log(startsWithH); // true (because "hey" starts with 'h')
```

### Exercise 3: every() - Check All Words Start with 'h'
```javascript
const wordsH = ["hello", "hey", "hola"];
const allStartWithH = wordsH.every(word => word.startsWith('h'));
console.log(allStartWithH); // true (all words start with 'h')
```

## Additional Practice Exercises

### Practice 1: Working with Objects
```javascript
const students = [
    { name: "Alice", grade: 85 },
    { name: "Bob", grade: 92 },
    { name: "Charlie", grade: 78 }
];

// Using forEach for reporting
students.forEach(student => {
    const status = student.grade >= 80 ? "PASS" : "NEEDS IMPROVEMENT";
    console.log(`${student.name}: ${student.grade}% - ${status}`);
});
```

### Practice 2: Complex Conditions with some()
```javascript
const products = [
    { name: "Laptop", price: 999, inStock: true },
    { name: "Phone", price: 699, inStock: false },
    { name: "Tablet", price: 299, inStock: true }
];

const hasExpensiveInStock = products.some(product => 
    product.price > 500 && product.inStock
);
```

### Practice 3: Validation with every()
```javascript
const emails = ["john@email.com", "jane@gmail.com", "bob@yahoo.com"];
const allValidEmails = emails.every(email => email.includes("@"));
```

## Method Comparison

| Method | Purpose | Returns | Early Termination | Use Case |
|--------|---------|---------|-------------------|----------|
| `forEach()` | Execute for each | `undefined` | No | Side effects, logging |
| `some()` | At least one matches | `boolean` | Yes | Existence checks |
| `every()` | All elements match | `boolean` | Yes | Validation |

## Key Takeaways

1. **forEach**: Use for actions/side effects, not for testing conditions
2. **some**: Use when you need to know if "any" element satisfies a condition
3. **every**: Use when you need to ensure "all" elements satisfy a condition
4. **Performance**: `some()` and `every()` are optimized with early termination
5. **Readability**: These methods make code more expressive than traditional loops

## Files Structure

```
Exercises XP/
├── exercises.js     # Main implementation with all examples
├── index.html       # Interactive webpage with testing interface
└── README.md        # This documentation file
```

## How to Run

1. **Node.js**: `node exercises.js`
2. **Browser**: Open `index.html` and use interactive buttons
3. **Console**: Check browser developer tools for detailed output

## Useful Resources

- Video on forEach method
- Video #2 on forEach method  
- Video on some method
- Video on every method

## Next Steps

- Practice with more complex data structures
- Combine these methods with other array methods
- Explore performance implications in large datasets
- Learn about `map()`, `filter()`, and `reduce()` methods

---

**Remember**: Use `forEach` for actions, `some` for "any", `every` for "all"!