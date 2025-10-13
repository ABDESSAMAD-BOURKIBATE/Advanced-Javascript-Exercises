# Daily Challenge - True or False

## Challenge Description
Create an `allTruthy` function that takes in arguments and returns `true` if all arguments are truthy, and `false` otherwise.

## Function Specifications

### Main Implementation
```javascript
function allTruthy(...args) {
    return args.every(arg => arg);
}
```

### Features Implemented
- ✅ Multiple implementation approaches (every(), for...of, reduce(), traditional for loop)
- ✅ Interactive testing interface with real-time results
- ✅ Predefined test cases with one-click testing
- ✅ Input parsing for different data types (strings, numbers, booleans, null, undefined)
- ✅ Comprehensive test tracking and statistics
- ✅ Console logging for debugging and educational purposes
- ✅ Responsive design with modern styling

## Test Cases Included

### True Cases
- `allTruthy(true, true, true)` → `true`
- `allTruthy("hello", "world")` → `true`
- `allTruthy(1, 2, 3)` → `true`
- `allTruthy([])` → `true` (empty array case)

### False Cases
- `allTruthy(true, false, true)` → `false`
- `allTruthy(5, 4, 3, 2, 1, 0)` → `false` (contains 0)
- `allTruthy(1, 2, "", 4)` → `false` (contains empty string)
- `allTruthy(null, undefined)` → `false` (falsy values)
- `allTruthy(0)` → `false` (zero is falsy)

## Implementation Methods

### Method 1: Array.every()
```javascript
function allTruthy(...args) {
    return args.every(arg => arg);
}
```
**Pros:** Concise, functional programming approach, built-in array method
**Cons:** Requires understanding of every() method

### Method 2: for...of Loop
```javascript
function allTruthyLoop(...args) {
    for (const arg of args) {
        if (!arg) return false;
    }
    return true;
}
```
**Pros:** Clear logic flow, early termination, readable
**Cons:** More verbose than every() method

### Method 3: reduce()
```javascript
function allTruthyReduce(...args) {
    return args.reduce((acc, curr) => acc && Boolean(curr), true);
}
```
**Pros:** Functional approach, demonstrates reduce() usage
**Cons:** Less intuitive for boolean operations

### Method 4: Traditional for Loop
```javascript
function allTruthyForLoop(...args) {
    for (let i = 0; i < args.length; i++) {
        if (!args[i]) return false;
    }
    return true;
}
```
**Pros:** Classic approach, familiar to all developers
**Cons:** More verbose, uses index-based iteration

## JavaScript Truthiness Reference

### Falsy Values (return false in boolean context)
- `false`
- `0` (zero)
- `-0` (negative zero)
- `0n` (BigInt zero)
- `""` or `''` (empty string)
- `null`
- `undefined`
- `NaN`

### Truthy Values (return true in boolean context)
- `true`
- Any non-zero number (`1`, `-1`, `3.14`, etc.)
- Any non-empty string (`"hello"`, `" "`, `"0"`, etc.)
- Objects (`{}`, `[]`, `function(){}`, etc.)
- Arrays (even empty ones `[]`)

## Usage Instructions

### Interactive Testing
1. Open `index.html` in a web browser
2. Enter comma-separated values in the input field
3. Click "Test Function" or press Enter
4. View results with visual feedback

### Input Format Examples
- Numbers: `1, 2, 3, 0`
- Booleans: `true, false, true`
- Strings: `"hello", "", "world"`
- Mixed: `1, true, "test", null`
- Special values: `null, undefined, 0, ""`

### Console Testing
Open browser DevTools and run:
```javascript
// Basic tests
allTruthy(true, true, true);    // true
allTruthy(1, 2, 0);            // false
allTruthy("hello", "world");    // true

// Compare implementations
testAllImplementations();       // Runs all methods
runAllExamples();              // Runs predefined test cases
explainTruthiness();           // Shows truthiness examples
```

## Files Structure
```
Daily Challenge True or False/
├── index.html          # Main HTML interface
├── script.js           # JavaScript implementations
├── style.css           # Styling and animations
└── README.md           # This documentation
```

## Technical Features

### Error Handling
- Input validation and parsing
- Try-catch blocks for robust error handling
- User-friendly error messages

### UI/UX Features
- Real-time result display with color coding
- Test result tracking and statistics
- Responsive design for all devices
- Smooth animations and transitions
- Keyboard support (Enter key)

### Educational Value
- Multiple implementation approaches
- Console logging for learning
- Truthiness explanation and examples
- Step-by-step result breakdown

## Browser Compatibility
- Modern browsers supporting ES6+ features
- Chrome, Firefox, Safari, Edge (latest versions)
- Requires JavaScript enabled

## Learning Objectives
- Understanding JavaScript truthiness and falsy values
- Working with rest parameters (`...args`)
- Array methods: `every()`, `reduce()`
- Loop constructs: `for...of`, traditional `for`
- Boolean logic and conditional operations
- Error handling and input validation
- DOM manipulation and event handling

---

**Challenge completed with comprehensive testing interface and multiple implementation approaches!**