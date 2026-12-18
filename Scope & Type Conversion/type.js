// Type Conversion in JavaScript

// 1. Explicit conversion
// 2. Implicit conversion


//Explicit Type Conversion

// String to Number
let age = "22";
console.log(typeof age);
let convertedAge = Number(age);

console.log(convertedAge);
console.log(typeof convertedAge);

// Number to String
let price = 500;
console.log(typeof price);
let result = String(price);

console.log(result);
console.log(typeof result);

// Value to Boolean
console.log(Boolean(1));       // true
console.log(Boolean(0));       // false
console.log(Boolean("Hello")); // true
console.log(Boolean(""));      // false