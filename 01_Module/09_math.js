/* ===================================================
📘 JAVASCRIPT NUMBERS - SHORT NOTES
=================================================== */

// 1️⃣ Primitive Number (simple number stored directly in memory)
const score = 400;
console.log(score);           // 400 → Direct number
console.log(typeof score);    // "number" → primitive type

// 2️⃣ Number Object (created using 'new Number()')
const balance = new Number(100);
console.log(balance);         // [Number: 100] → Object wrapper around primitive number
console.log(typeof balance);  // "object" → because it's created using 'new'

// 3️⃣ Common Number Methods
console.log(balance.toString().length); // Converts number → string → counts digits (3)
console.log(balance.toFixed(1));        // Returns "100.0" → rounds to 1 decimal place

const otherNumber = 123.345344;
console.log(otherNumber.toPrecision(4)); // "123.3" → total digits = 4 (includes before+after decimal)

const hundreds = 10000000;
console.log(hundreds.toLocaleString());  // "10,000,000" → adds commas based on locale formatting

// 4️⃣ Number Constants
console.log(Number.MAX_VALUE); // Largest possible number JS can represent
console.log(Number.MIN_VALUE); // Smallest positive number JS can represent (closest to 0)

/* ===================================================
🧠 SUMMARY:
- Primitive numbers → simple values stored in stack
- Number objects → wrapped form (object in heap)
- Methods: toString(), toFixed(), toPrecision(), toLocaleString()
- Constants: Number.MAX_VALUE, Number.MIN_VALUE
=================================================== */


// ===================================================
// ➕ MATH OBJECT (BUILT-IN GLOBAL OBJECT)
// ===================================================

/*
Math object provides built-in mathematical constants and functions.
⚠️ Note: Math is *not* a constructor (cannot use new Math()).
*/

// 1️⃣ Math Object Overview
console.log(Math); // Shows available constants & functions

// 2️⃣ Common Math Methods
console.log(Math.abs(-4));      // 4 → absolute (removes negative sign)
console.log(Math.round(4.6));   // 5 → rounds to nearest integer
console.log(Math.ceil(4.2));    // 5 → rounds up
console.log(Math.floor(4.3));   // 4 → rounds down

console.log(Math.max(4,5,6,7,8)); // 8 → returns largest number
console.log(Math.min(4,5,6,7,8)); // 4 → returns smallest number

// 3️⃣ Random Numbers
console.log(Math.random());           // Random decimal (0 ≤ x < 1)
console.log((Math.random() * 10) + 1); // Random decimal (1 ≤ x < 11)
console.log((Math.random() * 10) + 1); // Another example (for variation)

// 4️⃣ Random Integer in Range (inclusive)
const min1 = 10;
const max1 = 20;

// Formula to get random integer between 10 and 20 (both inclusive)
console.log(Math.floor(Math.random() * (max1 - min1 + 1)) + min1);

/* ===================================================
🧠 SUMMARY:
Math.abs(x)      → Absolute value
Math.round(x)    → Round to nearest integer
Math.ceil(x)     → Round up
Math.floor(x)    → Round down
Math.max(...n)   → Maximum value
Math.min(...n)   → Minimum value
Math.random()    → Random decimal [0,1)
Random Integer   → Math.floor(Math.random()*(max-min+1))+min
=================================================== */


// ====================================================
// 📌 RANDOM INTEGER IN A RANGE (TRICK)
// ====================================================

/*
Goal: Generate a random integer between a minimum and maximum value (inclusive)
*/

const min = 10;
const max = 20;

// Formula:
console.log(Math.floor(Math.random() * (max - min + 1)) + min);

/* 🔍 Explanation:
1️⃣ Math.random() → Generates a random decimal number between 0 (inclusive) and 1 (exclusive)
   Example: 0.0 ≤ x < 1.0

2️⃣ Multiply by (max - min + 1) → Scales the range
   Example: (20 - 10 + 1) = 11 → 0 ≤ x < 11

3️⃣ Math.floor(...) → Converts decimal to integer (rounds down)
   Example: 0 ≤ x < 11 → 0,1,2,...,10

4️⃣ Add min → Shifts range from 0-10 to 10-20
   Final output → random integer: 10,11,...,20
*/

/* ✅ Summary:
Random integer between min & max (inclusive) formula:
Math.floor(Math.random() * (max - min + 1)) + min
*/




