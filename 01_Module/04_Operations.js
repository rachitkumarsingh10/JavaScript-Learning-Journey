//*************** Operations **************************//

let value = 3;
let negValue = -value;    // Unary negation
console.log(negValue);    // Output: -3

// Arithmetic operations
console.log(2 + 2);       // Addition: 4
console.log(5 - 3);       // Subtraction: 2
console.log(4 * 3);       // Multiplication: 12
console.log(10 / 2);      // Division: 5
console.log(7 % 3);       // Modulus (remainder): 1
console.log(2 ** 3);      // Exponentiation: 8

// Increment / Decrement
let count = 5;
count++;                 // count = 6
console.log(count);

count--;                 // count = 5
console.log(count);

// Assignment operations
let a = 10;
a += 5;                  // a = a + 5 -> 15
console.log(a);

a *= 2;                  // a = a * 2 -> 30
console.log(a);

// Comparison operators
console.log(5 > 3);      // true
console.log(5 == "5");   // true (loose equality)
console.log(5 === "5");  // false (strict equality)
console.log(5 != 4);     // true

// Logical operators
console.log(true && false);  // false (AND)
console.log(true || false);  // true  (OR)
console.log(!true);          // false (NOT)


console.log("---------------------------------------------------------")

//*************** Concatination **************************//

let str1 = "Rachit";
let str2 = "Singh";
let str3 = str1 + str2;     // String concatenation

console.log(str3);          // Output: "RachitSingh"

// + operator with strings and numbers
console.log("1" + 2);       // "12"  (number 2 converted to string)
console.log(1 + "2");       // "12"  (number 1 converted to string)
console.log("1" + 2 + 2);   // "122" (left to right: "1"+2="12", "12"+2="122")
console.log(2 + 2 + "2");   // "42"  (2+2=4, then 4+"2"="42")

console.log("---------------------------------------------------------")

//*************** Code Readability Example ************************//

// Expression: (3 + 4) * 5 % 7
// Step 1: 3 + 4 = 7
// Step 2: 7 * 5 = 35
// Step 3: 35 % 7 = 0 (remainder of division)
console.log((3 + 4) * 5 % 7);  // Output: 0

// Unary plus operator converts value to number
console.log(+true);   // true → 1

// Unary plus on empty string converts to 0
console.log(+"");     // Output: 0

