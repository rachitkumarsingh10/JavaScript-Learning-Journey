// ====================================================
// 1️⃣ JAVASCRIPT DATA TYPES - COMPLETE NOTES
// ====================================================
// JavaScript is a **Dynamic Type Language**
// → You don’t have to declare a variable type explicitly.
// → The type is automatically assigned at runtime.

let a = 10;        // number
let b = "Rachit";  // string
let c = true;      // boolean


// ====================================================
// 🔹 1️⃣ PRIMITIVE DATA TYPES (Stored by Value)
// ====================================================
// Total → 7 Primitive Types
// 1. String
// 2. Number
// 3. Boolean
// 4. Null
// 5. Undefined
// 6. BigInt
// 7. Symbol

// 👉 Examples:
let str = "Hello";       // String
let num = 25;            // Number
let isTrue = false;      // Boolean
let val = null;          // Null → empty or no value
let x;                   // Undefined → variable declared but not assigned
let big = 123n;          // BigInt → large integer values beyond Number range
let sym = Symbol("id");  // Symbol → unique and immutable identifier


// ====================================================
// 🔹 2️⃣ NON-PRIMITIVE (REFERENCE) DATA TYPES
// ====================================================
// These store a *reference (address)* in memory.
// Common examples → Object, Array, Function

let arr = [10, 20, 30];               // Array
let obj = { name: "Rachit", age: 21 }; // Object

function greet() {                     // Function → special type of object
  console.log("Hello World");
}
greet();  // Output: Hello World


// ====================================================
// 🔹 MEMORY CONCEPT (STACK vs HEAP)
// ====================================================
//
// 🧱 Primitive Types → Stored in Stack Memory
//    → Stores actual value directly.
// 🧰 Non-Primitive Types → Stored in Heap Memory
//    → Stores a reference (address) pointing to the data.


// ====================================================
// 🔹 typeof Operator
// ====================================================
// Used to check the type of a value or variable.

console.log(typeof sym);   // Output: "symbol"


// ====================================================
// 🧠 SUMMARY NOTES
// ====================================================
//
// 🔸 Primitive (Value Types)
// → String, Number, Boolean, Null, Undefined, BigInt, Symbol
//
// 🔸 Non-Primitive (Reference Types)
// → Object, Array, Function
//
// 🔸 JavaScript is Dynamic Typed
// → Variable types are determined automatically at runtime.
//
// ✅ Example Recap:
// typeof "Hello" → "string"
// typeof 25 → "number"
// typeof null → "object" (known JS quirk)
// typeof Symbol("id") → "symbol"
// typeof [1,2,3] → "object"
// typeof function(){} → "function"
//
// ====================================================

