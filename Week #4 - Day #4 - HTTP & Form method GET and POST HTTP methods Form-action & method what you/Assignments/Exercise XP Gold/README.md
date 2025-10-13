# Exercise XP Gold - HTML Form Data Transfer

## Overview
This exercise demonstrates how to send form data from one HTML file to another and display it using DOM manipulation.

## Files Created

### 1. `index.html` - Main Form Page
- Contains a form with three inputs:
  - **NAME:** Text input for first name
  - **LAST NAME:** Text input for last name
  - **Submit:** Submit button
- Uses GET method to send data to `result.html`
- Includes form validation and input formatting
- Responsive design with modern CSS styling

### 2. `result.html` - Results Display Page
- Receives form data via URL parameters
- Uses DOM manipulation to display the sent data in a `<section>` tag
- Features:
  - Personalized greeting with submitted name
  - Formatted data display
  - URL and technical information
  - Back button to return to form
  - Animated data presentation

## Key Features

### Form Features (index.html)
✅ **Three Required Inputs:** name, lastname, submit
✅ **Form Validation:** Ensures both fields are filled
✅ **Input Formatting:** Auto-capitalizes first letters
✅ **Visual Feedback:** Loading state on submit
✅ **Responsive Design:** Works on all screen sizes

### Results Features (result.html)
✅ **DOM Manipulation:** Uses JavaScript to create and populate elements
✅ **Section Tag Display:** All data shown within `<section id="formResults">`
✅ **URL Parameter Parsing:** Extracts data from GET parameters
✅ **Error Handling:** Shows message if no data received
✅ **Technical Information:** Displays URL and parsed parameters

## How It Works

1. **User fills out the form** in `index.html`
2. **Form submits with GET method** → `result.html?name=John&lastname=Doe`
3. **JavaScript extracts URL parameters** using `URLSearchParams`
4. **DOM manipulation creates elements** to display the data
5. **Data is shown in section tag** with formatting and styling

## DOM Manipulation Techniques Used

### Creating Elements
```javascript
const dataItem = document.createElement('div');
const label = document.createElement('span');
const valueSpan = document.createElement('span');
```

### Setting Content and Attributes
```javascript
label.className = 'data-label';
label.textContent = key.toUpperCase() + ':';
valueSpan.textContent = decodeURIComponent(value);
```

### Appending to Section Tag
```javascript
const resultsSection = document.getElementById('formResults');
resultsSection.appendChild(dataDisplay);
```

## Data Flow
```
index.html (Form) 
    ↓ (GET Method)
result.html?name=John&lastname=Doe
    ↓ (JavaScript)
URLSearchParams extraction
    ↓ (DOM Manipulation)
Section tag display
```

## Testing Instructions

1. Open `index.html` in a web browser
2. Fill in the name and last name fields
3. Click Submit
4. Observe how data appears in `result.html` within the section tag
5. Check the URL to see the GET parameters
6. Use browser Developer Tools to inspect the DOM structure

## Technical Details

- **Method:** GET (data visible in URL)
- **Action:** `result.html`
- **Data Display:** DOM-generated elements in `<section>` tag
- **Error Handling:** Graceful handling of missing data
- **Styling:** Modern CSS with responsive design
- **Animation:** Smooth data presentation effects

## Requirements Met

✅ Form with name, lastname, and submit inputs
✅ Data sent to another HTML file
✅ Data displayed in a section tag using DOM
✅ Professional styling and user experience
✅ Error handling and validation
✅ Technical documentation and comments