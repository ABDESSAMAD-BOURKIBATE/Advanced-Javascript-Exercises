// ====================================
// ANAGRAM DETECTOR - JAVASCRIPT
// Daily Challenge Implementation
// ====================================

console.log("📝 Anagram Detector - Loading...");

// ====================================
// CORE ANAGRAM FUNCTION
// ====================================

/**
 * Check if two strings are anagrams of each other
 * @param {string} str1 - First string to compare
 * @param {string} str2 - Second string to compare
 * @returns {boolean} - True if strings are anagrams, false otherwise
 */
function isAnagram(str1, str2) {
    console.log(`🔍 Checking anagram: "${str1}" vs "${str2}"`);
    
    // Normalize strings: remove spaces and convert to lowercase
    const normalize = (str) => {
        return str.replace(/\s+/g, '').toLowerCase();
    };
    
    const normalized1 = normalize(str1);
    const normalized2 = normalize(str2);
    
    console.log(`📝 Normalized: "${normalized1}" vs "${normalized2}"`);
    
    // Check if lengths are different (quick exit)
    if (normalized1.length !== normalized2.length) {
        console.log(`❌ Different lengths: ${normalized1.length} vs ${normalized2.length}`);
        return false;
    }
    
    // Sort characters and compare
    const sorted1 = normalized1.split('').sort().join('');
    const sorted2 = normalized2.split('').sort().join('');
    
    console.log(`🔤 Sorted: "${sorted1}" vs "${sorted2}"`);
    
    const result = sorted1 === sorted2;
    console.log(`✅ Result: ${result}`);
    
    return result;
}

// ====================================
// ALTERNATIVE IMPLEMENTATIONS
// ====================================

/**
 * Alternative implementation using character frequency counting
 * @param {string} str1 - First string
 * @param {string} str2 - Second string
 * @returns {boolean} - True if anagrams
 */
function isAnagramFrequency(str1, str2) {
    const normalize = (str) => str.replace(/\s+/g, '').toLowerCase();
    
    const normalized1 = normalize(str1);
    const normalized2 = normalize(str2);
    
    if (normalized1.length !== normalized2.length) {
        return false;
    }
    
    // Count character frequencies
    const freq1 = {};
    const freq2 = {};
    
    for (const char of normalized1) {
        freq1[char] = (freq1[char] || 0) + 1;
    }
    
    for (const char of normalized2) {
        freq2[char] = (freq2[char] || 0) + 1;
    }
    
    // Compare frequencies
    for (const char in freq1) {
        if (freq1[char] !== freq2[char]) {
            return false;
        }
    }
    
    return true;
}

/**
 * Alternative implementation using reduce method
 * @param {string} str1 - First string
 * @param {string} str2 - Second string
 * @returns {boolean} - True if anagrams
 */
function isAnagramReduce(str1, str2) {
    const normalize = (str) => str.replace(/\s+/g, '').toLowerCase();
    
    const normalized1 = normalize(str1);
    const normalized2 = normalize(str2);
    
    if (normalized1.length !== normalized2.length) {
        return false;
    }
    
    // Use reduce to build sorted string
    const sortString = (str) => {
        return str.split('').reduce((acc, char) => {
            return acc + char;
        }, '').split('').sort().join('');
    };
    
    return sortString(normalized1) === sortString(normalized2);
}

// ====================================
// APPLICATION STATE
// ====================================
let testHistory = [];
let testCounter = 0;

// DOM Elements
const form = document.getElementById('anagramForm');
const string1Input = document.getElementById('string1');
const string2Input = document.getElementById('string2');
const resultDisplay = document.getElementById('result');
const testHistoryContainer = document.getElementById('testHistory');
const clearHistoryBtn = document.getElementById('clearHistory');
const exampleButtons = document.querySelectorAll('.example-btn');

// ====================================
// UTILITY FUNCTIONS
// ====================================

/**
 * Display result in the UI
 * @param {boolean} isAnagram - Whether strings are anagrams
 * @param {string} str1 - First string
 * @param {string} str2 - Second string
 * @param {Object} details - Additional details about the test
 */
function displayResult(isAnagram, str1, str2, details = {}) {
    resultDisplay.className = 'result-display';
    
    if (isAnagram) {
        resultDisplay.classList.add('success');
        resultDisplay.innerHTML = `
            <div class="result-content">
                <i class="fas fa-check-circle"></i>
                <h3>✅ Yes! These are anagrams!</h3>
                <p><strong>"${str1}"</strong> and <strong>"${str2}"</strong> contain the same letters.</p>
                ${details.normalized ? `<small>Normalized: "${details.normalized[0]}" ↔ "${details.normalized[1]}"</small>` : ''}
            </div>
        `;
    } else {
        resultDisplay.classList.add('error');
        resultDisplay.innerHTML = `
            <div class="result-content">
                <i class="fas fa-times-circle"></i>
                <h3>❌ No, these are not anagrams</h3>
                <p><strong>"${str1}"</strong> and <strong>"${str2}"</strong> do not contain the same letters.</p>
                ${details.reason ? `<small>Reason: ${details.reason}</small>` : ''}
            </div>
        `;
    }
    
    // Add animation
    resultDisplay.style.transform = 'scale(0.95)';
    resultDisplay.style.opacity = '0';
    
    requestAnimationFrame(() => {
        resultDisplay.style.transform = 'scale(1)';
        resultDisplay.style.opacity = '1';
        resultDisplay.style.transition = 'all 0.3s ease';
    });
}

/**
 * Add test to history
 * @param {string} str1 - First string
 * @param {string} str2 - Second string
 * @param {boolean} result - Test result
 * @param {string} method - Method used for testing
 */
function addToHistory(str1, str2, result, method = 'sort') {
    testCounter++;
    
    const historyItem = {
        id: testCounter,
        string1: str1,
        string2: str2,
        result: result,
        method: method,
        timestamp: new Date().toLocaleTimeString(),
        date: new Date().toLocaleDateString()
    };
    
    testHistory.unshift(historyItem); // Add to beginning
    
    // Keep only last 10 tests
    if (testHistory.length > 10) {
        testHistory = testHistory.slice(0, 10);
    }
    
    updateHistoryDisplay();
}

/**
 * Update history display in UI
 */
function updateHistoryDisplay() {
    if (testHistory.length === 0) {
        testHistoryContainer.innerHTML = '<p class="no-history">No tests performed yet. Try the examples above!</p>';
        return;
    }
    
    const historyHTML = testHistory.map(item => `
        <div class="history-item ${item.result ? 'success' : 'error'}">
            <div class="history-details">
                <div class="history-strings">
                    "${item.string1}" ↔ "${item.string2}"
                </div>
                <div class="history-result">
                    ${item.date} at ${item.timestamp} • Method: ${item.method}
                </div>
            </div>
            <div class="history-status ${item.result ? 'success' : 'error'}">
                ${item.result ? 'Anagram' : 'Not Anagram'}
            </div>
        </div>
    `).join('');
    
    testHistoryContainer.innerHTML = historyHTML;
}

/**
 * Clear test history
 */
function clearHistory() {
    testHistory = [];
    testCounter = 0;
    updateHistoryDisplay();
    console.log("🗑️ Test history cleared");
}

/**
 * Validate input strings
 * @param {string} str1 - First string
 * @param {string} str2 - Second string
 * @returns {Object} - Validation result
 */
function validateInputs(str1, str2) {
    const errors = [];
    
    if (!str1 || str1.trim().length === 0) {
        errors.push("First string cannot be empty");
    }
    
    if (!str2 || str2.trim().length === 0) {
        errors.push("Second string cannot be empty");
    }
    
    if (str1 && str1.trim().length > 100) {
        errors.push("First string is too long (max 100 characters)");
    }
    
    if (str2 && str2.trim().length > 100) {
        errors.push("Second string is too long (max 100 characters)");
    }
    
    return {
        isValid: errors.length === 0,
        errors: errors
    };
}

/**
 * Perform anagram test with detailed analysis
 * @param {string} str1 - First string
 * @param {string} str2 - Second string
 * @returns {Object} - Detailed test result
 */
function performAnagramTest(str1, str2) {
    const startTime = performance.now();
    
    // Normalize for analysis
    const normalize = (str) => str.replace(/\s+/g, '').toLowerCase();
    const normalized1 = normalize(str1);
    const normalized2 = normalize(str2);
    
    // Run the test
    const result = isAnagram(str1, str2);
    
    const endTime = performance.now();
    const executionTime = (endTime - startTime).toFixed(3);
    
    // Additional analysis
    const details = {
        normalized: [normalized1, normalized2],
        lengths: [str1.length, str2.length],
        normalizedLengths: [normalized1.length, normalized2.length],
        executionTime: executionTime,
        reason: null
    };
    
    if (!result) {
        if (normalized1.length !== normalized2.length) {
            details.reason = `Different lengths after normalization: ${normalized1.length} vs ${normalized2.length}`;
        } else {
            details.reason = "Letters don't match when sorted";
        }
    }
    
    return {
        result: result,
        details: details
    };
}

// ====================================
// EVENT HANDLERS
// ====================================

/**
 * Handle form submission
 * @param {Event} event - Form submit event
 */
function handleFormSubmit(event) {
    event.preventDefault();
    
    const str1 = string1Input.value.trim();
    const str2 = string2Input.value.trim();
    
    console.log(`🧪 Testing: "${str1}" vs "${str2}"`);
    
    // Validate inputs
    const validation = validateInputs(str1, str2);
    if (!validation.isValid) {
        resultDisplay.className = 'result-display error';
        resultDisplay.innerHTML = `
            <div class="result-content">
                <i class="fas fa-exclamation-triangle"></i>
                <h3>⚠️ Validation Error</h3>
                <ul style="text-align: left; margin-top: 1rem;">
                    ${validation.errors.map(error => `<li>${error}</li>`).join('')}
                </ul>
            </div>
        `;
        return;
    }
    
    // Perform test
    const testResult = performAnagramTest(str1, str2);
    
    // Display result
    displayResult(testResult.result, str1, str2, testResult.details);
    
    // Add to history
    addToHistory(str1, str2, testResult.result, 'sort');
    
    console.log(`📊 Test completed in ${testResult.details.executionTime}ms`);
}

/**
 * Handle example button clicks
 * @param {Event} event - Click event
 */
function handleExampleClick(event) {
    const button = event.currentTarget;
    const str1 = button.dataset.string1;
    const str2 = button.dataset.string2;
    
    // Fill inputs
    string1Input.value = str1;
    string2Input.value = str2;
    
    // Perform test automatically
    const testResult = performAnagramTest(str1, str2);
    displayResult(testResult.result, str1, str2, testResult.details);
    addToHistory(str1, str2, testResult.result, 'example');
    
    // Visual feedback
    button.style.transform = 'scale(0.95)';
    setTimeout(() => {
        button.style.transform = 'scale(1)';
    }, 150);
    
    console.log(`📌 Example tested: "${str1}" vs "${str2}" = ${testResult.result}`);
}

/**
 * Handle input changes (for real-time feedback)
 */
function handleInputChange() {
    const str1 = string1Input.value.trim();
    const str2 = string2Input.value.trim();
    
    if (str1 && str2 && str1.length > 0 && str2.length > 0) {
        // Could add real-time preview here
        console.log(`📝 Input changed: "${str1}" vs "${str2}"`);
    }
}

// ====================================
// INITIALIZATION
// ====================================

/**
 * Initialize the application
 */
function initializeApp() {
    console.log("🚀 Initializing Anagram Detector...");
    
    // Form submission
    form.addEventListener('submit', handleFormSubmit);
    
    // Example buttons
    exampleButtons.forEach(button => {
        button.addEventListener('click', handleExampleClick);
    });
    
    // Clear history button
    clearHistoryBtn.addEventListener('click', clearHistory);
    
    // Input change listeners (optional real-time feedback)
    string1Input.addEventListener('input', handleInputChange);
    string2Input.addEventListener('input', handleInputChange);
    
    // Keyboard shortcuts
    document.addEventListener('keydown', (event) => {
        // Enter key to submit (when inputs are focused)
        if (event.key === 'Enter' && (event.target === string1Input || event.target === string2Input)) {
            event.preventDefault();
            form.dispatchEvent(new Event('submit'));
        }
        
        // Escape key to clear inputs
        if (event.key === 'Escape') {
            string1Input.value = '';
            string2Input.value = '';
            resultDisplay.className = 'result-display info';
            resultDisplay.innerHTML = `
                <div class="result-content">
                    <i class="fas fa-info-circle"></i>
                    <p>Enter two strings above to check if they are anagrams</p>
                </div>
            `;
        }
    });
    
    // Initialize history display
    updateHistoryDisplay();
    
    // Focus first input
    string1Input.focus();
    
    console.log("✅ Anagram Detector initialized successfully!");
    
    // Run some tests in console for demonstration
    setTimeout(() => {
        console.log("\n🧪 Running sample tests...");
        const testCases = [
            ["listen", "silent"],
            ["astronomer", "moon starer"],
            ["conversation", "voices rant on"],
            ["hello", "world"],
            ["The Eyes", "They See"]
        ];
        
        testCases.forEach(([str1, str2]) => {
            const result = isAnagram(str1, str2);
            console.log(`"${str1}" ↔ "${str2}": ${result ? '✅' : '❌'}`);
        });
        
        console.log("\n📊 All sample tests completed!");
    }, 1000);
}

// ====================================
// ADDITIONAL UTILITIES
// ====================================

/**
 * Generate anagram statistics
 * @returns {Object} - Statistics about performed tests
 */
function getAnagramStats() {
    const totalTests = testHistory.length;
    const successfulAnagrams = testHistory.filter(test => test.result).length;
    const failedTests = totalTests - successfulAnagrams;
    
    return {
        totalTests,
        successfulAnagrams,
        failedTests,
        successRate: totalTests > 0 ? ((successfulAnagrams / totalTests) * 100).toFixed(1) : 0
    };
}

/**
 * Export test history as JSON
 * @returns {string} - JSON string of test history
 */
function exportTestHistory() {
    return JSON.stringify(testHistory, null, 2);
}

// ====================================
// START APPLICATION
// ====================================

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', initializeApp);

// Make functions available globally for console testing
window.isAnagram = isAnagram;
window.isAnagramFrequency = isAnagramFrequency;
window.isAnagramReduce = isAnagramReduce;
window.getAnagramStats = getAnagramStats;
window.exportTestHistory = exportTestHistory;
window.clearHistory = clearHistory;

// Export for testing (if needed)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        isAnagram,
        isAnagramFrequency,
        isAnagramReduce,
        validateInputs,
        performAnagramTest
    };
}

console.log("📝 Anagram Detector script loaded successfully!");
console.log("💡 Available console functions: isAnagram(), getAnagramStats(), exportTestHistory()");