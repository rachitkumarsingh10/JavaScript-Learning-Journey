// ====================================================
// 1️⃣ OPERATIONS, CONCATENATION & CODE READABILITY
// ====================================================


// ====================================================
// 🔹 Unary & Arithmetic Operations
// ====================================================
// Basic mathematical operations with examples.

let value = 3;
let negValue = -value;    // Unary negation converts value to its negative
console.log(negValue);    // Output: -3

// 🔸 Arithmetic operators
console.log(2 + 2);       // Addition → 4
console.log(5 - 3);       // Subtraction → 2
console.log(4 * 3);       // Multiplication → 12
console.log(10 / 2);      // Division → 5
console.log(7 % 3);       // Modulus (remainder) → 1
console.log(2 ** 3);      // Exponentiation → 8 (2³)


// ====================================================
// 🔹 Increment & Decrement Operators
// ====================================================
// Used to increase or decrease a value by 1.

let count = 5;
count++;  // Post-increment: count = 6
console.log(count);  // 6

count--;  // Post-decrement: count = 5
console.log(count);  // 5


// ====================================================
// 🔹 Assignment Operators
// ====================================================
// Shorthand ways to perform arithmetic and assign values.

let a = 10;
a += 5;  // a = a + 5 → 15
console.log(a);

a *= 2;  // a = a * 2 → 30
console.log(a);


// ====================================================
// 🔹 Comparison Operators
// ====================================================
// Used to compare two values and return boolean results.

console.log(5 > 3);      // true
console.log(5 == "5");   // true  → Loose equality (type conversion allowed)
console.log(5 === "5");  // false → Strict equality (no type conversion)
console.log(5 != 4);     // true  → Not equal


// ====================================================
// 🔹 Logical Operators
// ====================================================
// Combine or invert boolean values.

console.log(true && false);  // false → AND: true only if both true
console.log(true || false);  // true  → OR: true if at least one true
console.log(!true);          // false → NOT: inverts the value


// ====================================================
// 2️⃣ STRING CONCATENATION & TYPE COERCION
// ====================================================
// The + operator is used to join strings or convert numbers to strings.

let str1 = "Rachit";
let str2 = "Singh";
let str3 = str1 + str2;     // String concatenation
console.log(str3);          // Output: "RachitSingh"

// 🔸 When + is used with strings and numbers
console.log("1" + 2);       // "12" → number 2 converted to string
console.log(1 + "2");       // "12" → number 1 converted to string
console.log("1" + 2 + 2);   // "122" → left to right: "1"+2="12", then "12"+2="122"
console.log(2 + 2 + "2");   // "42"  → (2+2)=4, then 4+"2"="42"


// ====================================================
// 3️⃣ CODE READABILITY & UNARY PLUS EXAMPLES
// ====================================================
// Demonstrating operator precedence and the unary plus (+) operator.


// Expression: (3 + 4) * 5 % 7
// Step 1: 3 + 4 = 7
// Step 2: 7 * 5 = 35
// Step 3: 35 % 7 = 0 (remainder)
console.log((3 + 4) * 5 % 7);  // Output: 0


// 🔹 Unary plus converts values to numbers
console.log(+true);   // true → 1
console.log(+"");     // empty string → 0


// ====================================================
// 🧠 SUMMARY NOTES
// ====================================================
//
// 🔸 Arithmetic Operators → +, -, *, /, %, ** (basic math)
// 🔸 Assignment Operators → +=, -=, *=, /= (shorthand math)
// 🔸 Comparison Operators → ==, ===, !=, >, <, >=, <=
// 🔸 Logical Operators → && (AND), || (OR), ! (NOT)
// 🔸 String Concatenation → "+" joins strings or coerces numbers to strings
// 🔸 Unary Plus (+) → Converts booleans/strings to numbers
//
// ✅ Example Recap:
// (3 + 4) * 5 % 7 → 0
// "1" + 2 + 2 → "122"
// 2 + 2 + "2" → "42"
// +true → 1
// +"" → 0
// ====================================================


