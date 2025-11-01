/* ================================
📘 JAVASCRIPT DATA TYPES - NOTES
================================= */

/*
JavaScript is a **Dynamic Type Language**,
→ It means you don’t need to declare variable type.
→ The type is decided automatically at runtime.
Example:
*/
let a = 10;        // number
let b = "Rachit";  // string
let c = true;      // boolean


// ---------------------------------------------
// 1️⃣ PRIMITIVE DATA TYPES (Stored by value)
// ---------------------------------------------
/*
There are 7 primitive data types:
1. String
2. Number
3. Boolean
4. Null
5. Undefined
6. BigInt
7. Symbol
*/

// Examples:
let str = "Hello";     // String
let num = 25;          // Number
let isTrue = false;    // Boolean
let val = null;        // Null → empty or no value
let x;                 // Undefined → not assigned
let big = 123n;        // BigInt → for large numbers
let sym = Symbol("id"); // Symbol → unique identifier


// ---------------------------------------------
// 2️⃣ NON-PRIMITIVE (REFERENCE) DATA TYPES
// ---------------------------------------------
/*
These store **reference (address) of data in memory**
Examples: Object, Array, Function
*/
let arr = [10, 20, 30];         // Array

let obj = { name: "Rachit", age: 21 }; // Object


function greet() {              // Function - called object function
  console.log("Hello World");
}
greet()


// ---------------------------------------------
// 🧠 MEMORY CONCEPT
// ---------------------------------------------
/*
Primitive → Stored directly in stack (value stored)
Non-Primitive → Stored in heap (reference stored)
*/


/* ✅ SUMMARY:
Primitive Types → String, Number, Boolean, Null, Undefined, BigInt, Symbol
Non-Primitive → Object, Array, Function
JS is Dynamic Type → Variable type is decided at runtime.
*/

// How to find datatype -: typeof 
console.log( typeof sym)
