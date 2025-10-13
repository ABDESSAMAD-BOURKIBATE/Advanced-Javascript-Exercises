// Exercise 1: Dog age to Human years

const data = [
  {
    name: 'Butters',
    age: 3,
    type: 'dog'
  },
   {
    name: 'Cuty',
    age: 5,
    type: 'rabbit'
  },
  {
    name: 'Lizzy',
    age: 6,
    type: 'dog'
  },
  {
    name: 'Red',
    age: 1,
    type: 'cat'
  },
  {
    name: 'Joey',
    age: 3,
    type: 'dog'
  },
  {
    name: 'Rex',
    age: 10,
    type: 'dog'
  },
];

// Using a loop to find the sum of dogs' ages in human years
let dogAgesSumLoop = 0;
for (let i = 0; i < data.length; i++) {
  if (data[i].type === 'dog') {
    dogAgesSumLoop += data[i].age * 7;
  }
}
console.log('Sum of dogs ages (loop):', dogAgesSumLoop);

// Using reduce() method to find the sum of dogs' ages in human years
const dogAgesSumReduce = data.reduce((sum, animal) => {
  return animal.type === 'dog' ? sum + (animal.age * 7) : sum;
}, 0);
console.log('Sum of dogs ages (reduce):', dogAgesSumReduce);

// Exercise 2: Email cleanup

const userEmail3 = ' cannotfillemailformcorrectly@gmail.com ';
const cleanEmail = userEmail3.trim();
console.log('Clean email:', cleanEmail);

// Exercise 3: Employees #3

const users = [
  { firstName: 'Bradley', lastName: 'Bouley', role: 'Full Stack Resident' },
  { firstName: 'Chloe', lastName: 'Alnaji', role: 'Full Stack Resident' },
  { firstName: 'Jonathan', lastName: 'Baughn', role: 'Enterprise Instructor' },
  { firstName: 'Michael', lastName: 'Herman', role: 'Lead Instructor' },
  { firstName: 'Robert', lastName: 'Hajek', role: 'Full Stack Resident' },
  { firstName: 'Wes', lastName: 'Reid', role: 'Instructor'},
  { firstName: 'Zach', lastName: 'Klabunde', role: 'Instructor'}
];

const usersObject = {};
for (let i = 0; i < users.length; i++) {
  const fullName = `${users[i].firstName} ${users[i].lastName}`;
  usersObject[fullName] = users[i].role;
}
console.log('Users object:', usersObject);

// Exercise 4: Array to Object

const letters = ['x', 'y', 'z', 'z'];

// Using for loop
const letterCountLoop = {};
for (let i = 0; i < letters.length; i++) {
  if (letterCountLoop[letters[i]]) {
    letterCountLoop[letters[i]]++;
  } else {
    letterCountLoop[letters[i]] = 1;
  }
}
console.log('Letter count (loop):', letterCountLoop);

// Using reduce() method
const letterCountReduce = letters.reduce((acc, letter) => {
  acc[letter] = (acc[letter] || 0) + 1;
  return acc;
}, {});
console.log('Letter count (reduce):', letterCountReduce);