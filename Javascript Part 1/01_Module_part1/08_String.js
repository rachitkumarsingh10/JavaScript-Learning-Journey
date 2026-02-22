/* ===================================================
📘 TOPIC: STRING OPERATIONS & TEMPLATE LITERALS IN JS
=================================================== */

/*
JavaScript provides many ways to handle and modify strings.
Strings are immutable and can be created using literals or objects.
*/


// ===================================================
// 🧩 Example 1: String Concatenation vs Template Literal
// ===================================================
const name = "Hitesh";
const repoCount = 50;

// ❌ Old method (String Concatenation)
console.log(name + repoCount + " Value");
// Output: Hitesh50 Value

// ✅ Modern method (Template Literal using Backticks)
console.log(`Hello my name is ${name} and my repo count is ${repoCount}`);
// Output: Hello my name is Hitesh and my repo count is 50

/*
💡 Template literals use backticks `` and ${variable} syntax.
They are easier to read and maintain.
*/


// ===================================================
// 🧩 Example 2: String Object and Properties
// ===================================================
const gameName = new String('BGMI-India');

console.log(gameName);        // [String: 'BGMI-India']
console.log(gameName[0]);     // B
console.log(gameName.__proto__); // Shows all string methods

console.log(gameName.length);          // 9
console.log(gameName.toLowerCase());   // bgmi-india
console.log(gameName.charAt(3));       // M
console.log(gameName.indexOf('I'));    // 4


// ===================================================
// 🧩 Example 3: String Extraction Methods
// ===================================================

// substring(start, end) → cannot use negative index
const newString = gameName.substring(0, 4);
console.log(newString); // BGMI

// slice(start, end) → supports negative indexes
const anotherString = gameName.slice(-8, 4);
console.log(anotherString); // GMI


// ===================================================
// 🧩 Example 4: Removing Extra Spaces (trim)
// ===================================================
const newString1 = "   hitesh    ";
console.log(newString1.trim()); // "hitesh"


// ===================================================
// 🧩 Example 5: String Replace & Search
// ===================================================
const url = "https://chatgpt.com/c/%20choudry";

console.log(url.replace('%20', '-')); // https://chatgpt.com/c/-choudry
console.log(url.includes("chat"));    // true


// ===================================================
// 🧩 Example 6: Split String into Array
// ===================================================
console.log(gameName.split("-"));
// Output: ['BGMI', 'India']


/* ===================================================
📘 DIFFERENCE BETWEEN FUNCTION & METHOD
===================================================

🔹 FUNCTION:
   - A block of code designed to perform a specific task.
   - Can be defined and called independently.
   - Example:
        function greet() {
            console.log("Hello World");
        }
        greet();  // calling function

🔹 METHOD:
   - A function that belongs to an object.
   - Called using dot notation (object.method()).
   - Example:
        let str = "Hello";
        console.log(str.toUpperCase()); // toUpperCase() is a method of String object.

🧠 Simple Trick:
👉 Function = Independent
👉 Method   = Function inside an Object
*/


/* ===================================================
✅ SUMMARY
===================================================

🔹 String Creation:
   const str1 = "Hello";
   const str2 = new String("Hello");

🔹 Common String Methods:
   length          → str.length
   toLowerCase()   → Converts to lowercase
   toUpperCase()   → Converts to uppercase
   charAt(i)       → Returns character at index i
   indexOf('x')    → Returns position of 'x'
   substring(a,b)  → Extracts string (no negatives)
   slice(a,b)      → Extracts string (can use negatives)
   trim()          → Removes spaces
   replace(a,b)    → Replace part of string
   includes('x')   → Checks if substring exists
   split('-')      → Splits into array

🔹 Template Literals:
   Use backticks (``) and ${variable} placeholders.
   Example: `My name is ${name}`

🔹 Function vs Method:
   Function → Independent block of code
   Method   → Function inside an object

=================================================== */


// ---------------------------------------------------
// ⚖️ DIFFERENCE TABLE (Easy to Remember)
// ---------------------------------------------------

/*
| Feature                | String Literal            | String Object                |
|------------------------|---------------------------|-------------------------------|
| Creation Method        | "text"                    | new String("text")           |
| Type                   | Primitive (string)        | Object                       |
| Stored In              | Stack Memory              | Heap Memory                  |
| Comparison (==)        | Compares by value         | Compares by reference         |
| Comparison (===)       | true                      | false (different types)       |
| Recommended?           | ✅ Yes                    | ❌ No (used rarely)           |
*/








