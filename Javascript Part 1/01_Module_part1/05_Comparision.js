// ====================================================
// 1️⃣ JAVASCRIPT COMPARISON & TYPE CONVERSION
// ====================================================
// Understanding how loose and strict equality work in JS,
// and how type coercion affects comparison results.


// ====================================================
// 🔹 Loose Equality (==) — Performs Type Conversion
// ====================================================
// JS automatically converts types before comparing values.

console.log("02" == 2);    
// ✅ true → "02" is converted to number 2 → 2 == 2

console.log("02.0" == 2);  
// ✅ true → "02.0" converts to 2 (loose equality does coercion)

console.log(true == 2);    
// ❌ false → true becomes 1 → 1 != 2

console.log(true == 1);    
// ✅ true → true converts to 1 → 1 == 1


// ====================================================
// 🔹 Comparison with null and undefined
// ====================================================
// null and undefined behave *inconsistently* with comparison operators.

console.log(null > 0);     
// ❌ false → null → 0 → 0 > 0 → false

console.log(null == 0);    
// ❌ false → null is only equal to undefined (not to 0)

console.log(null >= 0);    
// ✅ true → null → 0 → 0 >= 0 → true

console.log(undefined == 0);
// ❌ false → undefined is equal only to null

// ====================================================
// 🔹 Strict Equality (===) — No Type Conversion
// ====================================================
// Checks both *value* and *type*. If types differ, result is false.

console.log("02" === 2);   
// ❌ false → string !== number


// ====================================================
// 🧠 SUMMARY NOTES
// ====================================================
//
// 🔸 Loose Equality (==) → Converts values before comparison
// 🔸 Strict Equality (===) → Compares value + type (no conversion)
//
// ✅ Key Outcomes:
// "02" == 2        → true
// true == 1        → true
// null == undefined→ true
// null >= 0        → true
// null > 0         → false
// undefined == 0   → false
// "02" === 2       → false
//
// 🧩 Tip:
// Always prefer === for reliable comparisons — avoids unwanted type coercion.
//
// ====================================================

