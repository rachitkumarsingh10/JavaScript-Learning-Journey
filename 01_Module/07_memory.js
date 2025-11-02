// ====================================================
// 1️⃣ MEMORY MANAGEMENT IN JAVASCRIPT
// ====================================================
//
// 💾 JavaScript handles memory automatically
// → No manual allocation or freeing (unlike C/C++).
// → The Garbage Collector removes unused objects.
//
// 🧠 Two types of memory used in JS:
//    1️⃣ Stack → For Primitive Data (value-based)
//    2️⃣ Heap  → For Non-Primitive Data (reference-based)
// ====================================================


// ====================================================
// 🔹 STACK MEMORY (Used for Primitive Types)
// ====================================================
//
// 👉 Stores actual *values*.
// 👉 Each variable gets its *own copy*.
// 👉 Changing one variable does NOT affect the other.

let myYoutube = "Gamer";
let anotherName = myYoutube; // A copy of value is created
anotherName = "Coder";

console.log(myYoutube);   // Output: Gamer
console.log(anotherName); // Output: Coder


/*
🧩 DIAGRAM — STACK MEMORY

┌────────────────────┐      ┌────────────────────┐
│ myYoutube: 'Gamer' │      │ anotherName: 'Coder' │
└────────────────────┘      └────────────────────┘

✔ Each variable stores its own *independent* value (copied).
*/


// ====================================================
// 🔹 HEAP MEMORY (Used for Non-Primitive Types)
// ====================================================
//
// 👉 Stores *references* (memory addresses).
// 👉 Variables hold the reference, not the actual value.
// 👉 Changing one variable affects all that share the reference.

let userOne = { name: "Rachit", age: 32 };
let userTwo = userOne;  // Points to the same reference
userTwo.name = "Singh";

console.log(userOne.name); // Output: Singh
console.log(userTwo.name); // Output: Singh


/*
🧩 DIAGRAM — HEAP MEMORY

┌────────────────────┐
│ userOne ----------┐│
│ userTwo ----------┘│
└────────────────────┘
        ↓
┌────────────────────────────┐
│  { name: "Singh", age: 32 }│
└────────────────────────────┘

⚠ Both variables point to the *same memory location*.
*/


// ====================================================
// 🔹 GARBAGE COLLECTION
// ====================================================
//
// JavaScript uses an automatic *Garbage Collector* that:
// → Frees memory of unused objects
// → Runs in the background (not manually controlled)
// → Uses "reachability" to determine what can be deleted
//
// Example: If no variable refers to an object → GC removes it.


// ====================================================
// 🧠 SUMMARY NOTES
// ====================================================
//
// 🔸 STACK → Primitive → Stored by *value*
// 🔸 HEAP  → Non-Primitive → Stored by *reference*
// 🔸 JS uses *Automatic Garbage Collection*
//
// ✅ Example Recap:
// myYoutube = "Gamer" → copy created
// userOne = {name:"Rachit"} → shared reference
// Changing userTwo.name → changes userOne.name too
//
// ====================================================

