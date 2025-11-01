

/* ================================
📘 JAVASCRIPT COMPARISON NOTES
(Type Conversion & Equality)
================================= */

console.log("02" == 2);    
// true → "02" is converted to number 2, so 2 == 2

console.log("02.0" == 2);  
// true → "02.0" → 2 after type conversion (loose equality does type coercion)

console.log(true == 2);    
// false → true becomes 1, and 1 != 2

console.log(true == 1);    
// true → true converts to 1, so 1 == 1

console.log(null > 0);     
// false → null converts to 0 in numeric comparison, but (0 > 0) is false

console.log(null == 0);    
// false → null is only loosely equal to undefined, not to 0

console.log(null >= 0);    
// true → null becomes 0 for comparison (0 >= 0 is true)

console.log(undefined == 0);
// false → undefined is only equal to null (not to 0, NaN, or any number)

console.log("02" === 2);   
// false → strict equality (===) checks type → string ≠ number

/* 
=================================
🧠 SUMMARY NOTES:
---------------------------------
==  → Loose Equality (performs type conversion)
=== → Strict Equality (no type conversion)
null == undefined → true
null >= 0 → true
null > 0 → false
undefined == 0 → false
=================================
*/
