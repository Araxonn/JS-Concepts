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


// Implicit Type Conversion

// String + Number = string
let a = "10";
let b = 20;

console.log(b + a);

// String - Number = number

let c = "10";
let d = 5;

console.log(c - d);

// Boolean conversion in arithmetic

console.log(true + 1);  // 2
console.log(false + 1); // 1