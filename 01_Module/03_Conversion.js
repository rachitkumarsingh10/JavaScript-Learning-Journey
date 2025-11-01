let score = "33";
let check1 = "33abc";
let check2 = null;

console.log(typeof score);          // "string"
console.log(typeof (score));        // "string"  (typeof can be used with or without parentheses)

console.log("---------------------------------------------------------");

let valueInNumber1 = Number(score);     // Converts "33" to 33
let valueInNumber2 = Number(check1);    // Converts "33abc" to NaN (invalid number)
let valueInNumber3 = Number(check2);    // Converts null to 0

console.log(typeof valueInNumber1 + "  " + valueInNumber1);  // "number  33"
console.log(typeof valueInNumber2 + "  " + valueInNumber2);  // "number  NaN"
console.log(typeof valueInNumber3 + "  " + valueInNumber3);  // "number  0"

console.log("---------------------------------------------------------");

/*
----------------------- Conversion Notes ------------------------

"33"     -> 33
"33abc"  -> NaN
"true"   -> NaN (not converted to 1 automatically)
"false"  -> NaN (not converted to 0 automatically)

Boolean conversion:

1       -> true
0       -> false
"String"-> true
""      -> false

-----------------------------------------------------------------
*/

console.log("Boolean Conversion");

let check3 = 1;
let valueInBoolean1 = Boolean(check3);

console.log(typeof valueInBoolean1 + "   " + valueInBoolean1);  // "boolean   true"

console.log("---------------------------------------------------------");

console.log("String Conversion");

// Example string conversion
let num = 123;
let bool = false;

console.log(String(num));     // "123"
console.log(String(bool));    // "false"


console.log("---------------------------------------------------------");
