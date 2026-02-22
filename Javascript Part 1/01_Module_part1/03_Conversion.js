// ====================================================
// 1️⃣ TYPE CONVERSION & COERCION IN JAVASCRIPT
// ====================================================


// ====================================================
// 🔹 Declaring Variables (Strings & null)
// ====================================================
// `score` and `check1` are strings, while `check2` is `null`.

let score = "33";
let check1 = "33abc";
let check2 = null;

console.log(typeof score);   // "string"
console.log(typeof (score)); // "string"  (Parentheses are optional with typeof)


// ====================================================
// 🔹 Converting Strings to Numbers using Number()
// ====================================================
// Number() attempts to convert any value to a number.
// If conversion fails, the result is NaN (Not-a-Number).

let valueInNumber1 = Number(score);   // Converts "33" → 33
let valueInNumber2 = Number(check1);  // Converts "33abc" → NaN
let valueInNumber3 = Number(check2);  // Converts null → 0

console.log(typeof valueInNumber1 + "  " + valueInNumber1);  // "number  33"
console.log(typeof valueInNumber2 + "  " + valueInNumber2);  // "number  NaN"
console.log(typeof valueInNumber3 + "  " + valueInNumber3);  // "number  0"


// ====================================================
// 🔹 Boolean Conversion
// ====================================================
// Boolean() converts values to true or false based on truthiness.
//
// 1 → true
// 0 → false
// "String" → true
// "" → false
// null → false
// undefined → false

console.log("Boolean Conversion");

let check3 = 1;
let valueInBoolean1 = Boolean(check3);

console.log(typeof valueInBoolean1 + "   " + valueInBoolean1);  // "boolean   true"

// ====================================================
// 🧠 Conversion Reference Notes
// ====================================================
//
// 🔸 String → Number
// "33"     → 33
// "33abc"  → NaN
// "true"   → NaN
// "false"  → NaN
//
// 🔸 Boolean → Number
// true  → 1
// false → 0
//
// 🔸 null → 0
// 🔸 undefined → NaN
//
// ✅ Summary: `Number()` safely converts numeric strings, but gives `NaN` for invalid inputs.

// ====================================================
// 🔹 String Conversion
// ====================================================
// String() converts numbers or booleans into their string form.

console.log("String Conversion");

let num = 123;
let bool = false;

console.log(String(num));   // "123"
console.log(String(bool));  // "false"



// ====================================================
// 🧾 SUMMARY NOTES
// ====================================================
//
// 🔹 `Number(value)` → Converts to number (returns NaN if invalid)
// 🔹 `Boolean(value)` → Converts to true/false based on truthiness
// 🔹 `String(value)` → Converts any value into string
//
// ✅ Example Recap:
// Number("33") → 33
// Number("33abc") → NaN
// Boolean(1) → true
// Boolean(0) → false
// String(123) → "123"
//
// ====================================================

