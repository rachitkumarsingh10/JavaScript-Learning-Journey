// ====================================================
// 1️⃣ INTRODUCTION TO JAVASCRIPT FUNDAMENTALS
// ====================================================
// 🔹 Topics Covered:
//    → Data Types (Primitive & Non-Primitive)
// ====================================================


// ====================================================
// 🔸 USE STRICT MODE
// ====================================================
// "use strict" enforces modern JS standards.
// It helps catch errors like undeclared variables.

"use strict";  // Treat all JS code as per the latest ECMAScript rules


// ====================================================
// ⚠️ ALERT FUNCTION (Not for Node.js)
// ====================================================
// alert("Hello World ") ❌
// Reason: 'alert()' works only in browsers, not Node.js, or can bind in html file  code 
// ====================================================


// ====================================================
// 🔹 BAD CODE READABILITY EXAMPLES
// ====================================================

console.log(3 + 3);  console.log("Rachit");  // ❌ Poor formatting

console.log(9
    + 3)
console.log("Rachit");  // ❌ Hard to read

// ====================================================
// ✅ GOOD CODE READABILITY EXAMPLES
// ====================================================

console.log(3 + 3);
console.log("Rachit");  // ✅ Clean and readable


// ====================================================
// 📘 JAVASCRIPT STANDARDS & DOCUMENTATION
// ====================================================
// 🔸 ECMAScript (ECMA): Defines official JavaScript standards
// 🔸 MDN Docs: Best source for practical JS usage examples
//    https://developer.mozilla.org/en-US/docs/Web/JavaScript
// ====================================================



// ====================================================
// 2️⃣ JAVASCRIPT DATA TYPES
// ====================================================
// JavaScript has 2 major types of data:
//  → Primitive
//  → Reference (Non-Primitive)
// ====================================================


// ====================================================
// ✅ PRIMITIVE DATA TYPES (7 TYPES)
// ====================================================

// 1. Number → Numeric values
let num = 42;  
console.log(typeof num); // Output: "number"

// 2. String → Text or characters
let name = "Alice";  
console.log(typeof name); // "string"

// 3. Boolean → true / false
let isOnline = true;  
console.log(typeof isOnline); // "boolean"

// 4. Undefined → Declared but not assigned
let x;  
console.log(typeof x); // "undefined"

// 5. Null → Intentionally empty value
let y = null;  
console.log(typeof y); // "object" (⚠️ Bug in JS type system)

// 6. Symbol → Unique and immutable identifier (ES6)
let sym = Symbol("id");  
console.log(typeof sym); // "symbol"

// 7. BigInt → For large integers (ES2020)
let big = 123456789012345678901234567890n;  
console.log(typeof big); // "bigint"


// ====================================================
// 🧠 SYMBOL EXPLANATION
// ====================================================
// Symbol creates a unique, immutable value
// Even if two symbols have same description, they’re different
/*
let s1 = Symbol("key");
let s2 = Symbol("key");
console.log(s1 === s2); // false
*/
// ====================================================



// ====================================================
// ✅ NON-PRIMITIVE (REFERENCE) DATA TYPES
// ====================================================

// 1. Object → Key-value pairs
let person = {
  firstName: "John",
  age: 30
};
console.log(typeof person); // "object"

// 2. Array → Ordered list of values
let scores = [95, 85, 76];
console.log(typeof scores); // "object" (Arrays are special objects)

// 3. Function → Reusable block of code
function greet() {
  console.log("Hello!");
}
console.log(typeof greet); // "function"

// 4. Other objects → Date, Map, Set, RegExp, etc.
let today = new Date();
console.log(typeof today); // "object"
// ====================================================


// ====================================================
// 🧩 typeof OPERATOR – Check Data Type
// ====================================================

console.log(typeof 100);           // "number"
console.log(typeof "JS");          // "string"
console.log(typeof true);          // "boolean"
console.log(typeof undefined);     // "undefined"
console.log(typeof null);          // "object"  ⚠️ Known JS bug
console.log(typeof {});            // "object"
console.log(typeof []);            // "object"
console.log(typeof function(){});  // "function"

// ====================================================
// ✅ SUMMARY NOTES
// ====================================================
// 🔸 Primitive Types → number, string, boolean, undefined, null, symbol, bigint
// 🔸 Reference Types → object, array, function, date, etc.
// 🔸 typeof null === "object" → Legacy bug
// 🔸 "use strict" helps enforce clean, modern code
// ====================================================




// Extra Personal Doubt Covered 

// a️ Using 'new Date()'  → Creates a DATE OBJECT
let a = new Date();  
console.log(a);              // Example Output: Sat Nov 01 2025 06:42:00 GMT+0530 (India Standard Time)
console.log(typeof a);       // Output: "object"

// Explanation:
// - 'new' creates an INSTANCE of the Date class.
// - It stores date and time in object form.
// - You can call methods like a.getFullYear(), a.getDate(), etc.


// b️ Using 'Date()' (WITHOUT 'new')  → Returns a STRING
let b = Date();              
console.log(b);              // Example Output: "Sat Nov 01 2025 06:42:00 GMT+0530 (India Standard Time)"
console.log(typeof b);       // Output: "string"

// Explanation:
// - When 'new' is not used, Date() just runs the function version.
// - It returns the current date and time as a *string*, not an object.


// c️⃣ Comparison Summary
console.log("a (with new):", typeof a); // object
console.log("b (without new):", typeof b); // string

// ✅ In short:
// 'new Date()'  → gives a DATE OBJECT (used for date/time calculations)
// 'Date()'      → gives a STRING (used only to show date/time text)
