// Exercises XP - Advanced Object Methods

console.log("=== Exercise 1: Location ===");

// Exercise 1: Location Analysis
const person = {
    name: 'John Doe',
    age: 25,
    location: {
        country: 'Canada',
        city: 'Vancouver',
        coordinates: [49.2827, -123.1207]
    }
}

const {name, location: {country, city, coordinates: [lat, lng]}} = person;
console.log(`I am ${name} from ${city}, ${country}. Latitude(${lat}), Longitude(${lng})`);
// Output: I am John Doe from Vancouver, Canada. Latitude(49.2827), Longitude(-123.1207)

console.log("\n=== Exercise 2: Display Student Info ===");

// Exercise 2: Display Student Info
function displayStudentInfo(objUser){
    const {first, last} = objUser;
    return `Your full name is ${first} ${last}`;
}

console.log(displayStudentInfo({first: 'Elie', last:'Schoppik'}));
// Output: Your full name is Elie Schoppik

console.log("\n=== Exercise 3: User & ID ===");

// Exercise 3: User & ID
const users = { user1: 18273, user2: 92833, user3: 90315 };

// Part 1: Turn users object into array
const usersArray = Object.entries(users);
console.log("Part 1 - Users array:", usersArray);
// Output: [ [ 'user1', 18273 ], [ 'user2', 92833 ], [ 'user3', 90315 ] ]

// Part 2: Multiply user's ID by 2
const usersArrayDoubled = usersArray.map(([user, id]) => [user, id * 2]);
console.log("Part 2 - Users array with doubled IDs:", usersArrayDoubled);
// Output: [ [ 'user1', 36546 ], [ 'user2', 185666 ], [ 'user3', 180630 ] ]

console.log("\n=== Exercise 4: Person Class ===");

// Exercise 4: Person Class Analysis
class Person {
  constructor(name) {
    this.name = name;
  }
}

const member = new Person('John');
console.log("typeof member:", typeof member);
// Output: object (instances of classes are objects)

console.log("\n=== Exercise 5: Dog Class ===");

// Exercise 5: Dog Class Extension Analysis
class Dog {
  constructor(name) {
    this.name = name;
  }
}

console.log("Dog class extension analysis:");
console.log("Option 1: Will NOT work - missing super() call");
console.log("Option 2: Will work - correct use of super() and parameters");
console.log("Option 3: Will NOT work - 'name' parameter not defined in constructor");
console.log("Option 4: Will NOT work - missing super() call in extended class");

// Correct implementation (Option 2):
class Labrador extends Dog {
  constructor(name, size) {
    super(name);
    this.size = size;
  }
}

const myDog = new Labrador("Buddy", "Large");
console.log("Correct Labrador instance:", myDog);

console.log("\n=== Exercise 6: Challenges ===");

// Exercise 6: Challenges

// Part 1: Evaluate expressions
console.log("Part 1 - Equality evaluations:");
const array1 = [2];
const array2 = [2];
const obj1 = {};
const obj2 = {};
console.log("[2] === [2]:", array1 === array2); // false - different array objects
console.log("{} === {}:", obj1 === obj2); // false - different object references

// Part 2: Object references
console.log("\nPart 2 - Object references:");
const object1 = { number: 5 }; 
const object2 = object1; 
const object3 = object2; 
const object4 = { number: 5};

object1.number = 4;
console.log("object2.number:", object2.number); // 4 - same reference as object1
console.log("object3.number:", object3.number); // 4 - same reference as object1
console.log("object4.number:", object4.number); // 5 - different object

// Part 3: Animal and Mammal classes
console.log("\nPart 3 - Animal and Mammal classes:");

class Animal {
    constructor(name, type, color) {
        this.name = name;
        this.type = type;
        this.color = color;
    }
}

class Mammal extends Animal {
    constructor(name, type, color) {
        super(name, type, color);
    }
    
    sound(animalSound) {
        return `${animalSound} I'm a ${this.type}, named ${this.name} and I'm ${this.color}`;
    }
}

// Create farmerCow object
const farmerCow = new Mammal("Lily", "cow", "brown and white");
console.log(farmerCow.sound("Moooo"));
// Output: Moooo I'm a cow, named Lily and I'm brown and white