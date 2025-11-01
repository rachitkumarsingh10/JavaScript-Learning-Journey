/*
   New JS Concepts
    classess
    Modules 
*/
// then introduced 
"use strict"; // treat all js code as new standard (Bydefault)



// alert(3+3)  we are using nodejs not browser

console.log(3+3);  console.log("Rachit")  // Bad code Readability

console.log(9
    +3)
    console.log("Rachit")  // Bad code Readability


console.log(3+3)
console.log("Rachit")  //  code Readability

/*
        Code Doccumentation 
        -->ecma  set js standards
        --> mdn (use)



*/


/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

// ==============================
// 📘 JavaScript Data Types Notes
// ==============================

// ✅ 1. PRIMITIVE DATA TYPES

// 1. Number – Any numeric value
let num = 42; // typeof num => "number"

// 2. String – Sequence of characters
let name = "Alice"; // typeof name => "string"

// 3. Boolean – true or false
let isOnline = true; // typeof isOnline => "boolean"

// 4. Undefined – Variable declared but no value assigned
let x; // typeof x => "undefined"

// 5. Null – Intentionally no value
let y = null; // typeof y => "object" (this is a JavaScript quirk)

// 6. Symbol – Unique identifier (ES6)
let sym = Symbol("id"); // typeof sym => "symbol"

// 7. BigInt – Large integers (ES2020)
let big = 123456789012345678901234567890n; // typeof big => "bigint"




// Symbol 

/* 
Symbol: unique, immutable identifier
let s1 = Symbol("key");
let s2 = Symbol("key");
console.log(s1 === s2);   false

*/


// ✅ 2. REFERENCE / NON-PRIMITIVE DATA TYPES

// 1. Object – Key-value pairs
let person = {
  firstName: "John",
  age: 30
}; // typeof person => "object"

// 2. Array – Ordered list
let scores = [95, 85, 76]; // typeof scores => "object" (Arrays are objects)

// 3. Function – Reusable block of code
function greet() {
  console.log("Hello!");
} // typeof greet => "function"

// 4. Other object types: Date, RegExp, Map, Set, etc.
let today = new Date(); // typeof today => "object"


// ✅ typeof Operator – Check data type
console.log(typeof 100);           // "number"
console.log(typeof "JS");          // "string"
console.log(typeof true);          // "boolean"
console.log(typeof undefined);     // "undefined"
console.log(typeof null);          // "object" (bug)
console.log(typeof {});            // "object"
console.log(typeof []);            // "object"
console.log(typeof function(){});  // "function"
