// Week #4 - Day #2 - Advanced Array Methods - Exercises XP Gold
// What you will learn: Array methods, Destructuring

// Exercise 1: Analyzing the map method
const result1 = [1, 2, 3].map(num => {
  if (typeof num === 'number') return num * 2;
  return ;
});

console.log("Exercise 1 - Output:", result1);

// Exercise 2: Analyzing the reduce method
const result2 = [[0, 1], [2, 3]].reduce(
  (acc, cur) => {
    return acc.concat(cur);
  },
  [1, 2],
);

console.log("Exercise 2 - Output:", result2);

// Exercise 3: Analyze this code
const arrayNum = [1, 2, 4, 5, 8, 9];
const newArray = arrayNum.map((num, i) => {
    console.log(num, i);
    alert(num);
    return num * 2;
})

console.log("Exercise 3 - Answer: 'i' represents the INDEX (0, 1, 2, 3, 4, 5)");

// Exercise 4: Nested arrays
const array = [[1],[2],[3],[[[4]]],[[[5]]]];
const flattened = array.flat(2);
console.log("Exercise 4.1 - Flattened:", JSON.stringify(flattened));

const greeting = [["Hello", "young", "grasshopper!"], ["you", "are"], ["learning", "fast!"]];
const joinedGreeting = greeting.map(subArray => subArray.join(" "));
console.log("Exercise 4.2 - Joined:", JSON.stringify(joinedGreeting));

const greetingString = greeting.map(subArray => subArray.join(" ")).join(" ");
console.log("Exercise 4.3 - String:", greetingString);

const trapped = [[[[[[[[[[[[[[[[[[[[[[[[[[3]]]]]]]]]]]]]]]]]]]]]]]]]];
const extracted = trapped.flat(Infinity);
console.log("Exercise 4.4 - Extracted:", JSON.stringify(extracted));

// BONUS: Destructuring Examples
const numbers = [1, 2, 3, 4, 5];
const [first, second, ...rest] = numbers;
console.log("BONUS - Array destructuring:", { first, second, rest });

const nestedArr = [[1, 2], [3, 4]];
const [[a, b], [c, d]] = nestedArr;
console.log("BONUS - Nested destructuring:", { a, b, c, d });
const person = { name: "John", age: 30, city: "New York" };
const { name, age, city } = person;
console.log("BONUS - Object destructuring:", { name, age, city });