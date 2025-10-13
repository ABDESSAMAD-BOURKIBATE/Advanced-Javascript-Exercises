// Exercises XP - HTTP & Forms JavaScript

console.log("=== HTTP & Forms Exercises ===");

// Exercise 3: JSON Mario - Detailed Analysis
const marioGame = {
    detail: "An amazing game!",
    characters: {
        mario: {
            description: "Small and jumpy. Likes princesses.",
            height: 10,
            weight: 3,
            speed: 12,
        },
        bowser: {
            description: "Big and green, Hates princesses.",
            height: 16,
            weight: 6,
            speed: 4,
        },
        princessPeach: {
            description: "Beautiful princess.",
            height: 12,
            weight: 2,
            speed: 2,
        }
    },
};

console.log("\n=== Exercise 3: JSON Mario Analysis ===");

// 1. Convert JS object to JSON
console.log("1. Original JavaScript Object:");
console.log(marioGame);

// 2. Convert to JSON (compact format)
const jsonString = JSON.stringify(marioGame);
console.log("\n2. Converted to JSON (compact):");
console.log(jsonString);

// 3. Convert to pretty printed JSON
const prettyJsonString = JSON.stringify(marioGame, null, 2);
console.log("\n3. Pretty printed JSON:");
console.log(prettyJsonString);

// 4. Analysis of nested objects
console.log("\n4. What happens to nested objects?");
console.log("- Nested objects are preserved in the JSON structure");
console.log("- The hierarchy is maintained: marioGame.characters.mario.description");
console.log("- All properties are converted to strings in JSON format");
console.log("- Numbers remain as numbers in JSON");
console.log("- Strings remain as strings in JSON");

// 5. Parse JSON back to JavaScript object
const parsedObject = JSON.parse(jsonString);
console.log("\n5. Parsed back to JavaScript object:");
console.log(parsedObject);

// 6. Verify nested structure is intact
console.log("\n6. Accessing nested properties after JSON conversion:");
console.log("Mario's description:", parsedObject.characters.mario.description);
console.log("Bowser's height:", parsedObject.characters.bowser.height);
console.log("Princess Peach's speed:", parsedObject.characters.princessPeach.speed);

// 7. Form Analysis
console.log("\n=== Forms Analysis ===");

console.log("\nExercise 1 - GET Method:");
console.log("- Data appears in the URL as query parameters");
console.log("- Format: ?name=value&message=value");
console.log("- Visible in browser address bar");
console.log("- Limited by URL length restrictions");
console.log("- Not secure for sensitive data");

console.log("\nExercise 2 - POST Method:");
console.log("- Data sent in the request body");
console.log("- Not visible in the URL");
console.log("- Check Network Tab → Request → Payload");
console.log("- More secure than GET");
console.log("- No size limitations like GET");
console.log("- Preferred for forms with sensitive data");

// 8. Debugging demonstration
function debugJSONConversion() {
    const original = marioGame;
    const json = JSON.stringify(original);
    const parsed = JSON.parse(json);
    
    // Breakpoint for debugging - use browser dev tools
    debugger;
    
    return {
        original: original,
        jsonString: json,
        parsedObject: parsed,
        areEqual: JSON.stringify(original) === JSON.stringify(parsed)
    };
}

// Export for potential use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        marioGame,
        jsonString,
        prettyJsonString,
        debugJSONConversion
    };
}