// ====================================================
// 1️⃣ VARIABLE DECLARATION & SCOPE IN JAVASCRIPT
// ====================================================
// 🔹 JS provides multiple ways to declare variables:
//     1. const → Constant, cannot be reassigned
//     2. let   → Block-scoped, recommended for modern JS
//     3. var   → Function-scoped (avoid using it)
// ====================================================


// ====================================================
// 🔹 Variable Declarations
// ====================================================

const accountId = 14453;   // Constant value (cannot be reassigned)
let accountEmail = "repo@gmail.com"; // Block-scoped, safe to modify
var accountPassword = "12345";       /* ⚠️ Not recommended
                                      var has function/global scope
                                      and can cause unexpected behavior
                                   */

                                      
accountCity = "Prayagraj";           // ❌ Possible but not recommended
                                     // Becomes global variable implicitly

let accountState; // Declared but not assigned → value will be "undefined"


// ====================================================
// 🔹 Output Section
// ====================================================

console.log(accountId);  // Prints single variable value

// Display all variables neatly in table format
console.table([accountId, accountEmail, accountCity, accountPassword, accountState]);


// ====================================================
// 🧩 SAMPLE OUTPUT
// ====================================================
//
// 14453
//
// ┌─────────┬──────────────┬────────────────┬───────────────┬────────────┐──────────────────────────────────────────────┐
// │ (index) │     0        │      1         │      2        │     3      │                   4                          │
// ├─────────┼──────────────┼────────────────┼───────────────┼────────────┤──────────────────────────────────────────────┤
// │ Values  │ 14453        │ repo@gmail.com │ Praygraj      │ 12345      │                                              │
// │         │              │                │               │            │    undefined (for accountState)              │
// └─────────┴──────────────┴────────────────┴───────────────┘───────────────────────────────────────────────────────────┘
// ============================================================================================================================


// ✅ SUMMARY:
// const → Fixed value, cannot change
// let   → Block-scoped, preferred for variables
// var   → Function/global scoped, avoid using
// undefined → Declared but not assigned value
// ====================================================
