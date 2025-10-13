// Daily Challenge - HTML Form JavaScript
// HTTP and HTTP methods, Form, JSON

console.log("Daily Challenge - HTML Form Loaded");

// Array to store submission history
let submissionHistory = [];

// Get DOM elements
const form = document.getElementById('userForm');
const nameInput = document.getElementById('name');
const lastnameInput = document.getElementById('lastname');
const jsonOutput = document.getElementById('jsonOutput');
const historyOutput = document.getElementById('submissionHistory');

// Main form submission handler
function handleFormSubmission(event) {
    // Prevent default form submission
    event.preventDefault();
    
    console.log("Form submission started");
    
    // Retrieve data from inputs
    const formData = {
        name: nameInput.value.trim(),
        lastname: lastnameInput.value.trim()
    };
    
    // Validate form data
    if (!validateFormData(formData)) {
        return false;
    }
    
    // Convert to JSON string
    const jsonString = JSON.stringify(formData);
    
    // Display JSON string on DOM
    displayJSONOnDOM(jsonString);
    
    // Add to submission history
    addToHistory(formData);
    
    // Update history display
    updateSubmissionHistory();
    
    // Show success feedback
    showSuccessFeedback();
    
    // Log to console
    console.log('Form Data Object:', formData);
    console.log('JSON String:', jsonString);
    
    return true;
}

// Function to validate form data
function validateFormData(data) {
    if (!data.name || !data.lastname) {
        alert('Please fill in both name and lastname fields.');
        return false;
    }
    
    if (data.name.length < 2 || data.lastname.length < 2) {
        alert('Name and lastname must be at least 2 characters long.');
        return false;
    }
    
    return true;
}

// Function to display JSON string on DOM
function displayJSONOnDOM(jsonString) {
    jsonOutput.innerHTML = jsonString;
    jsonOutput.classList.remove('empty-state');
    
    // Add animation effect
    jsonOutput.style.opacity = '0.5';
    setTimeout(() => {
        jsonOutput.style.opacity = '1';
    }, 100);
}

// Function to add data to submission history
function addToHistory(formData) {
    const historyEntry = {
        timestamp: new Date().toLocaleString(),
        data: formData,
        id: Date.now() // Unique ID for each submission
    };
    
    submissionHistory.push(historyEntry);
    
    // Keep only last 10 submissions
    if (submissionHistory.length > 10) {
        submissionHistory = submissionHistory.slice(-10);
    }
}

// Function to update submission history display
function updateSubmissionHistory() {
    if (submissionHistory.length > 0) {
        const historyHTML = submissionHistory.map((entry, index) => {
            return `
                <div style="margin-bottom: 10px; padding: 10px; background: #f8f9fa; border-radius: 4px; border-left: 3px solid #007bff;">
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                        <strong>Submission ${index + 1}</strong>
                        <small style="color: #666;">${entry.timestamp}</small>
                    </div>
                    <div style="margin-top: 5px; font-family: 'Courier New', monospace; background: white; padding: 8px; border-radius: 3px;">
                        ${JSON.stringify(entry.data)}
                    </div>
                </div>
            `;
        }).reverse().join(''); // Show newest first
        
        historyOutput.innerHTML = historyHTML;
    }
}

// Function to show success feedback
function showSuccessFeedback() {
    const submitBtn = document.querySelector('.submit-btn');
    const originalText = submitBtn.textContent;
    const originalColor = submitBtn.style.backgroundColor;
    
    // Change button appearance
    submitBtn.textContent = '✓ Sent!';
    submitBtn.style.backgroundColor = '#28a745';
    submitBtn.disabled = true;
    
    // Reset after delay
    setTimeout(() => {
        submitBtn.textContent = originalText;
        submitBtn.style.backgroundColor = originalColor || '#007bff';
        submitBtn.disabled = false;
    }, 1500);
}

// Function to format input names (capitalize first letter)
function formatName(input) {
    const value = input.value;
    if (value.length > 0) {
        input.value = value.charAt(0).toUpperCase() + value.slice(1).toLowerCase();
    }
}

// Function to clear submission history
function clearHistory() {
    submissionHistory = [];
    historyOutput.innerHTML = '<span class="empty-state">Submission history cleared...</span>';
    console.log('Submission history cleared');
}

// Function to export data as JSON file (bonus feature)
function exportDataAsJSON() {
    if (submissionHistory.length === 0) {
        alert('No data to export. Please submit the form first.');
        return;
    }
    
    const dataToExport = {
        exportDate: new Date().toISOString(),
        totalSubmissions: submissionHistory.length,
        submissions: submissionHistory
    };
    
    const jsonString = JSON.stringify(dataToExport, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = `form-submissions-${Date.now()}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    
    console.log('Data exported as JSON file');
}

// Event Listeners
document.addEventListener('DOMContentLoaded', function() {
    // Form submission
    form.addEventListener('submit', handleFormSubmission);
    
    // Input formatting
    nameInput.addEventListener('input', function() {
        formatName(this);
    });
    
    lastnameInput.addEventListener('input', function() {
        formatName(this);
    });
    
    // Keyboard shortcuts
    document.addEventListener('keydown', function(event) {
        // Ctrl+Enter to submit form
        if (event.ctrlKey && event.key === 'Enter') {
            event.preventDefault();
            form.dispatchEvent(new Event('submit'));
        }
        
        // Ctrl+Shift+C to clear history
        if (event.ctrlKey && event.shiftKey && event.key === 'C') {
            event.preventDefault();
            clearHistory();
        }
    });
    
    // Add additional buttons after page load
    setTimeout(addAdditionalButtons, 100);
    
    console.log('Event listeners attached successfully');
});

// Function to add additional buttons
function addAdditionalButtons() {
    const historySection = document.querySelector('.output-section:last-child');
    
    // Clear History Button
    const clearBtn = document.createElement('button');
    clearBtn.textContent = 'Clear History';
    clearBtn.style.cssText = `
        margin-top: 10px; 
        margin-right: 10px;
        padding: 5px 10px; 
        background: #dc3545; 
        color: white; 
        border: none; 
        border-radius: 4px; 
        cursor: pointer; 
        font-size: 12px;
    `;
    clearBtn.onclick = clearHistory;
    
    // Export JSON Button
    const exportBtn = document.createElement('button');
    exportBtn.textContent = 'Export JSON';
    exportBtn.style.cssText = `
        margin-top: 10px; 
        padding: 5px 10px; 
        background: #17a2b8; 
        color: white; 
        border: none; 
        border-radius: 4px; 
        cursor: pointer; 
        font-size: 12px;
    `;
    exportBtn.onclick = exportDataAsJSON;
    
    // Add hover effects
    [clearBtn, exportBtn].forEach(btn => {
        btn.addEventListener('mouseenter', function() {
            this.style.opacity = '0.8';
        });
        
        btn.addEventListener('mouseleave', function() {
            this.style.opacity = '1';
        });
    });
    
    // Append buttons
    historySection.appendChild(clearBtn);
    historySection.appendChild(exportBtn);
}

// Utility function to get current form data
function getCurrentFormData() {
    return {
        name: nameInput.value.trim(),
        lastname: lastnameInput.value.trim()
    };
}

// Utility function to reset form
function resetForm() {
    form.reset();
    jsonOutput.innerHTML = '<span class="empty-state">JSON data will appear here after form submission...</span>';
    console.log('Form reset');
}

// Export functions for testing (if needed)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        handleFormSubmission,
        validateFormData,
        displayJSONOnDOM,
        addToHistory,
        getCurrentFormData,
        resetForm
    };
}