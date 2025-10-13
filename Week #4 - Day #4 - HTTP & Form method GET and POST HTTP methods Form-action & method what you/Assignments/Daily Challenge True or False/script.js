// Daily Challenge - True or False
// Array methods & Conditionals

console.log("Daily Challenge - True or False - Loaded");

// Test results tracking
let testResults = [];
let testCounter = 0;

// Main Function Implementation - Method 1: Using Array.every()
function allTruthy(...args) {
    return args.every(arg => arg);
}

// Alternative Implementation - Method 2: Using for...of loop
function allTruthyLoop(...args) {
    for (const arg of args) {
        if (!arg) return false;
    }
    return true;
}

// Alternative Implementation - Method 3: Using reduce()
function allTruthyReduce(...args) {
    return args.reduce((acc, curr) => acc && Boolean(curr), true);
}

// Alternative Implementation - Method 4: Using traditional for loop
function allTruthyForLoop(...args) {
    for (let i = 0; i < args.length; i++) {
        if (!args[i]) return false;
    }
    return true;
}

// Test function for interactive testing
function testFunction() {
    const input = document.getElementById('testInput').value;
    const resultDiv = document.getElementById('result');
    
    try {
        // Parse the input string
        const values = parseInput(input);
        
        // Test the function
        const result = allTruthy(...values);
        
        // Display result
        displayResult(result, values, resultDiv);
        
        // Add to test results
        addTestResult(values, result);
        
        // Update summary
        updateTestSummary();
        
    } catch (error) {
        resultDiv.className = 'result-display result-false';
        resultDiv.innerHTML = `Error: ${error.message}`;
    }
}

// Function to parse input string into array of values
function parseInput(input) {
    if (!input.trim()) {
        throw new Error('Please enter some values to test');
    }
    
    // Split by comma and process each value
    const values = input.split(',').map(val => {
        const trimmed = val.trim();
        
        // Handle different value types
        if (trimmed === 'true') return true;
        if (trimmed === 'false') return false;
        if (trimmed === 'null') return null;
        if (trimmed === 'undefined') return undefined;
        if (trimmed === '""' || trimmed === "''") return '';
        if (trimmed.startsWith('"') && trimmed.endsWith('"')) {
            return trimmed.slice(1, -1); // Remove quotes for strings
        }
        if (trimmed.startsWith("'") && trimmed.endsWith("'")) {
            return trimmed.slice(1, -1); // Remove quotes for strings
        }
        if (!isNaN(trimmed) && trimmed !== '') return Number(trimmed);
        
        // Default to string
        return trimmed;
    });
    
    return values;
}

// Function to display test result
function displayResult(result, values, resultDiv) {
    const valuesString = values.map(val => {
        if (typeof val === 'string') return `"${val}"`;
        return String(val);
    }).join(', ');
    
    if (result) {
        resultDiv.className = 'result-display result-true';
        resultDiv.innerHTML = `✅ TRUE<br>allTruthy(${valuesString}) = ${result}`;
    } else {
        resultDiv.className = 'result-display result-false';
        resultDiv.innerHTML = `❌ FALSE<br>allTruthy(${valuesString}) = ${result}`;
    }
}

// Function to run predefined test cases
function runPredefinedTest(inputString) {
    document.getElementById('testInput').value = inputString;
    testFunction();
}

// Function to clear results
function clearResults() {
    const resultDiv = document.getElementById('result');
    resultDiv.className = 'result-display result-info';
    resultDiv.innerHTML = 'Enter values and click "Test Function" to see the result';
    
    document.getElementById('testInput').value = '';
    testResults = [];
    testCounter = 0;
    updateTestSummary();
}

// Function to add test result to tracking
function addTestResult(values, result) {
    testCounter++;
    testResults.push({
        id: testCounter,
        input: values,
        output: result,
        timestamp: new Date().toLocaleTimeString()
    });
    
    // Keep only last 10 results
    if (testResults.length > 10) {
        testResults = testResults.slice(-10);
    }
}

// Function to update test summary
function updateTestSummary() {
    const summaryDiv = document.getElementById('testSummary');
    
    if (testResults.length === 0) {
        summaryDiv.innerHTML = '<p>No tests run yet. Try the examples above!</p>';
        return;
    }
    
    const totalTests = testResults.length;
    const trueResults = testResults.filter(r => r.output === true).length;
    const falseResults = testResults.filter(r => r.output === false).length;
    
    const summaryHTML = `
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 15px; margin-bottom: 20px;">
            <div style="text-align: center; padding: 10px; background: #e6fffa; border-radius: 8px;">
                <div style="font-size: 24px; font-weight: bold; color: #38b2ac;">${totalTests}</div>
                <div style="color: #4a5568;">Total Tests</div>
            </div>
            <div style="text-align: center; padding: 10px; background: #c6f6d5; border-radius: 8px;">
                <div style="font-size: 24px; font-weight: bold; color: #22543d;">${trueResults}</div>
                <div style="color: #4a5568;">True Results</div>
            </div>
            <div style="text-align: center; padding: 10px; background: #fed7d7; border-radius: 8px;">
                <div style="font-size: 24px; font-weight: bold; color: #742a2a;">${falseResults}</div>
                <div style="color: #4a5568;">False Results</div>
            </div>
        </div>
        <div style="max-height: 200px; overflow-y: auto;">
            ${testResults.map(test => `
                <div style="padding: 8px; margin: 5px 0; background: #f8f9fa; border-radius: 5px; border-left: 3px solid ${test.output ? '#48bb78' : '#f56565'};">
                    <strong>Test ${test.id}:</strong> allTruthy(${test.input.map(v => typeof v === 'string' ? `"${v}"` : v).join(', ')}) = ${test.output}
                    <span style="float: right; color: #666; font-size: 12px;">${test.timestamp}</span>
                </div>
            `).reverse().join('')}
        </div>
    `;
    
    summaryDiv.innerHTML = summaryHTML;
}

// Function to run all example tests automatically
function runAllExamples() {
    console.log("Running all example tests...");
    
    // Test cases from the challenge
    const testCases = [
        { input: [true, true, true], expected: true },
        { input: [true, false, true], expected: false },
        { input: [5, 4, 3, 2, 1, 0], expected: false },
        { input: ["hello", "world"], expected: true },
        { input: [1, 2, "", 4], expected: false },
        { input: [null, undefined], expected: false },
        { input: [1, 2, 3], expected: true },
        { input: [0], expected: false },
        { input: [], expected: true }, // Empty array should return true
        { input: [false, false], expected: false },
        { input: ["", "test"], expected: false }
    ];
    
    console.log("=== All Example Tests ===");
    testCases.forEach((testCase, index) => {
        const result = allTruthy(...testCase.input);
        const passed = result === testCase.expected;
        console.log(`Test ${index + 1}: allTruthy(${testCase.input.map(v => typeof v === 'string' ? `"${v}"` : v).join(', ')}) = ${result} (Expected: ${testCase.expected}) ${passed ? '✅' : '❌'}`);
    });
}

// Alternative implementations testing
function testAllImplementations() {
    console.log("=== Testing All Implementations ===");
    
    const testCases = [
        [true, true, true],
        [true, false, true],
        [5, 4, 3, 2, 1, 0],
        ["hello", "world"],
        [1, 2, "", 4]
    ];
    
    testCases.forEach((testCase, index) => {
        const result1 = allTruthy(...testCase);
        const result2 = allTruthyLoop(...testCase);
        const result3 = allTruthyReduce(...testCase);
        const result4 = allTruthyForLoop(...testCase);
        
        const allSame = result1 === result2 && result2 === result3 && result3 === result4;
        
        console.log(`Test ${index + 1}: ${testCase.join(', ')}`);
        console.log(`  every(): ${result1}, loop: ${result2}, reduce(): ${result3}, for: ${result4} ${allSame ? '✅' : '❌'}`);
    });
}

// Truthiness explanation
function explainTruthiness() {
    console.log("=== JavaScript Truthiness Guide ===");
    
    const values = [
        { value: true, truthy: true },
        { value: false, truthy: false },
        { value: 1, truthy: true },
        { value: 0, truthy: false },
        { value: -1, truthy: true },
        { value: "", truthy: false },
        { value: "hello", truthy: true },
        { value: " ", truthy: true },
        { value: null, truthy: false },
        { value: undefined, truthy: false },
        { value: NaN, truthy: false },
        { value: [], truthy: true },
        { value: {}, truthy: true }
    ];
    
    values.forEach(item => {
        const actualTruthy = Boolean(item.value);
        console.log(`${typeof item.value === 'string' ? `"${item.value}"` : String(item.value)}: ${actualTruthy ? 'Truthy' : 'Falsy'} ${actualTruthy === item.truthy ? '✅' : '❌'}`);
    });
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log("DOM loaded, initializing...");
    
    // Run examples in console for reference
    setTimeout(() => {
        runAllExamples();
        testAllImplementations();
        explainTruthiness();
    }, 500);
    
    // Add Enter key support for input
    document.getElementById('testInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            testFunction();
        }
    });
});

// Export functions for testing (if needed)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        allTruthy,
        allTruthyLoop,
        allTruthyReduce,
        allTruthyForLoop,
        parseInput,
        testFunction
    };
}