// ====================================================
// 1️⃣ TRUTHY & FALSY VALUES + NULLISH & TERNARY OPERATORS
// ====================================================
// 🔹 This section covers how JavaScript evaluates conditions:
//    - Truthy and Falsy values
//    - Nullish Coalescing Operator (??)
//    - Ternary Operator (?:)
// ====================================================


// ====================================================
// 🔸 Truthy & Falsy Example (Basic Check)
// ====================================================

const userEmail = "demo@gmail.com";

if (userEmail) {
    console.log("Got user email");
} else {
    console.log("Don't have user email");
}

// ✅ Output: Got user email
// Because non-empty strings are truthy.


const userEmail1 = ""; // Empty string → falsy value

if (userEmail1) {
    console.log("Got user email");
} else {
    console.log("Don't have user email");
}

// ✅ Output: Don't have user email


// ====================================================
// 🔹 Falsy Values in JavaScript
// ====================================================
// false, 0, -0, 0n (BigInt zero), "", null, undefined, NaN

// ====================================================
// 🔹 Truthy Values in JavaScript
// ====================================================
// "0", 'false', " ", [], {}, function(){}
// (Any value that is not falsy is considered truthy)


// ====================================================
// 🔹 Checking Empty Object Example
// ====================================================

const emptyObj = {};

if (Object.keys(emptyObj).length === 0) {
    console.log("Object is empty");
}

// ✅ Output: Object is empty


// ====================================================
// 🔹 Nullish Coalescing Operator (??)  first value
// ====================================================
// Used to provide a fallback value when the left side is null or undefined.

let val1;
// val1 = 5 ?? 10        // Output: 5
// val1 = null ?? 10     // Output: 10
// val1 = undefined ?? 15 // Output: 15
val1 = null ?? 10 ?? 20; // First non-null value → 10

console.log(val1); // ✅ Output: 10

// ====================================================
// 🔹 Ternary Operator (?:)
// ====================================================
// Short form of if-else statement.

const iceTeaPrice = 100;
iceTeaPrice <= 80 ? console.log("less than 80") : console.log("more than 80");

// ✅ Output: more than 80


// ====================================================
// 🧠 SUMMARY NOTES
// ====================================================
// 🔸 Falsy → false, 0, -0, 0n, "", null, undefined, NaN
// 🔸 Truthy → Everything else (non-empty strings, arrays, objects, etc.)
// 🔸 Object.keys(obj).length === 0 → Check if object is empty
// 🔸 ?? → Returns first non-null/undefined value
// 🔸 Ternary → condition ? valueIfTrue : valueIfFalse
// ====================================================