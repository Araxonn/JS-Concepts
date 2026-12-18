console.log("Falsy values")

console.log(Boolean(0));         // false
console.log(Boolean(""));        // false
console.log(Boolean(null));      // false
console.log(Boolean(undefined)); // false
console.log(Boolean(NaN));       // false


console.log("Truthy values")
console.log(Boolean(1));        // true
console.log(Boolean(-1));       // true
console.log(Boolean("Hello"));  // true
console.log(Boolean("0"));      // true
console.log(Boolean("false"));  // true
console.log(Boolean([]));       // true
console.log(Boolean({}));       // true



let username = "";

if (username) {
    console.log("Welcome " + username);
} else {
    console.log("Please enter username");
}

// Op = Please enter username
// Because an empty string is falsy.

let products = [];

if (products) {
    console.log("Products available");
} else {
    console.log("No products");
}

if (products.length > 0) {
    console.log("Products available");
} else {
    console.log("No products");
}

// Products available
// empty array is truthy


// Scope = Where variables can be accessed
// Hoisting = How declarations are processed before execution
// Type conversion = Changing one data type into another
// Truthy/Falsy	= How JavaScript evaluates values as Boolean