/* ===================================================
📘 TOPIC: JAVASCRIPT ARRAYS
=================================================== */

/*
Arrays in JavaScript:
- Can store multiple data types (numbers, strings, boolean, objects)
- Are resizeable and dynamic
- Stored as reference type (non-primitive)
*/


// ====================================================
// 1️⃣ ARRAY DECLARATION
// ====================================================
const myArray = [0,1,2,3,4,5,true,"Rachit"]; // literal syntax
const myHeroes = ["Saktiman", "Naagraj"];
const myArray2 = new Array(1,2,3,44,65,67,89); // constructor syntax

console.log(myArray[0]); // Access first element → 0


// ====================================================
// 2️⃣ ARRAY COPY
// ====================================================

// Shallow Copy → copies reference (changes affect original)
const shallowCopy = myArray;
shallowCopy[0] = 999;
console.log(myArray[0]); // 999 → original changed

// Deep Copy → creates a new array (changes do NOT affect original)
const deepCopy = [...myArray]; // using spread operator
deepCopy[0] = 0;
console.log(myArray[0]);      // 999 → original unaffected

// ====================================================
// 3️⃣ ARRAY METHODS (Important & Commonly Used)
// ====================================================

// Let's assume we already have an array:
// let myArray = [1, 2, 3, 4, 5, true, "Rachit"];
console.log("Original Array:", myArray);

// ====================================================
// 🔹 push() → Adds element at the END of the array
// ====================================================

myArray.push(6);                  // Adds 6 to the end → [1,2,3,4,5,true,"Rachit",6]
console.log("After push:", myArray);

// ====================================================
// 🔹 pop() → Removes element from the END of the array
// ====================================================

myArray.pop();                    // Removes last element (6)
console.log("After pop:", myArray); // [1,2,3,4,5,true,"Rachit"]

// ====================================================
// 🔹 unshift() → Adds element at the START of the array
// ⚠️ Note: Not recommended for large arrays (slow operation)
// ====================================================

myArray.unshift(9);               // Adds 9 at the beginning → [9,1,2,3,4,5,true,"Rachit"]
console.log("After unshift:", myArray);

// ====================================================
// 🔹 shift() → Removes element from the START of the array
// ====================================================

myArray.shift();                  // Removes first element (9)
console.log("After shift:", myArray); // [1,2,3,4,5,true,"Rachit"]

// ====================================================
// 🔹 includes() → Checks if an element exists in the array
// Returns true or false (Boolean value)
// ====================================================

console.log("Includes 9?:", myArray.includes(9)); // false → 9 is not in array

// ====================================================
// 🔹 indexOf() → Returns the index (position) of an element
// Returns -1 if element not found
// ====================================================

console.log("Index of 9:", myArray.indexOf(9)); // -1 (not found)

// ====================================================
// 🔹 join() → Converts array elements into a single STRING
// Joins elements separated by commas (default)
// Original array is NOT changed
// ====================================================

const StringArray = myArray.join();  // Converts to string "1,2,3,4,5,true,Rachit"
console.log("Original Array:", myArray); // Still an array
console.log("Joined String:", StringArray); // "1,2,3,4,5,true,Rachit"
console.log("Type of newArray:", typeof StringArray); // "string"



/* ===================================================
🧠 SUMMARY
===================================================
- Array Declaration: [], new Array()
- Access: array[index]
- Copy: Shallow → reference, Deep → spread ([...array])
- Common Methods:
  push(), pop(), unshift(), shift(), includes(), indexOf(), join()
- Slice → returns portion, original unchanged
- Splice → modifies original array
=================================================== */

// ====================================================
// 4️⃣ SLICE vs SPLICE (Very Common Interview Question)
// ====================================================

const myArray1 = [0, 1, 2, 3, 4, 5, true, "Rachit"];
console.log("Original Array:", myArray1); 
// 👉 [0, 1, 2, 3, 4, 5, true, "Rachit"]

// ====================================================
// 🔹 slice(start, end)
// → Extracts a portion of the array
// → Does NOT modify the original array
// → 'end' index is EXCLUDED
// ====================================================

const myn1 = myArray1.slice(1, 3);  
// Extracts elements from index 1 to (3-1) = 2
console.log("slice(1,3) →", myn1);          
// 👉 [1, 2]
console.log("After slice, Original Array →", myArray1);  
// 👉 [0, 1, 2, 3, 4, 5, true, "Rachit"]

// ====================================================
// 🔹 splice(start, deleteCount)
// → Removes (or replaces/adds) elements in the array
// → DOES modify the original array
// → Returns the removed elements
// ====================================================

const myn2 = myArray1.splice(1, 3);  
// Removes 3 elements starting from index 1 → removes [1, 2, 3]
console.log("splice(1,3) →", myn2);          
// 👉 [1, 2, 3]
console.log("After splice, Original Array →", myArray1);  
// 👉 [0, 4, 5, true, "Rachit"]

// ====================================================
// 🧠 Summary Notes
// ====================================================
// slice()  → Copy portion → ❌ No change to original
// splice() → Remove/Insert portion → ✅ Changes original
// ====================================================

// ✅ Final Output Summary:
// Original Array before operations → [0, 1, 2, 3, 4, 5, true, "Rachit"]
// slice(1,3) Result → [1, 2]
// splice(1,3) Result → [1, 2, 3]
// Final Array after splice → [0, 4, 5, true, "Rachit"]











