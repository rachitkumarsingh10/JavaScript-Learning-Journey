/* ===============================================
💾 MEMORY MANAGEMENT IN JAVASCRIPT
===============================================

Old languages like C → memory managed manually
Modern JS → memory handled automatically 
(by Garbage Collector)
*/


// ================================
// 📍 STACK MEMORY (for Primitive)
// ================================
/*
👉 Stores actual value
👉 Each variable gets its own copy
👉 Changing one does not affect the other
*/

let myYoutube = "Gamer";
let anotherName = myYoutube; // copy created
anotherName = "Coder";

console.log(myYoutube);   // Gamer
console.log(anotherName); // Coder

/*
🧩 DIAGRAM (Stack Memory)

┌────────────────────┐      ┌────────────────────┐
│  myYoutube: 'Gamer'│      │ anotherName: 'Coder'│
└────────────────────┘      └────────────────────┘

✔ Each variable stores its own value (copy)
*/


// ================================
// 📍 HEAP MEMORY (for Non-Primitive)
// ================================
/*
👉 Stores reference (memory address)
👉 Both variables point to same data
👉 Changing one affects the other
*/

let userOne = { name: "Rachit", age:32 };
let userTwo = userOne; // same reference
userTwo.name = "Singh";

console.log(userOne.name); // Singh
console.log(userTwo.name); // Singh

/*
🧩 DIAGRAM (Heap Memory)

┌────────────────────┐
│ userOne ----------┐│
│ userTwo ----------┘│
└────────────────────┘
        ↓
┌───────────────────────────┐
│   { name: "Singh" }       │
└───────────────────────────┘

⚠ Both variables point to same memory address
*/


// ================================
// ✅ SUMMARY
// ================================
/*
STACK → Primitive → Stored by value (copy)
HEAP  → Non-Primitive → Stored by reference (address)
JS → Dynamic & Automatic memory management (Garbage Collected)
*/
