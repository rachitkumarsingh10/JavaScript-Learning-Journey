/* ===================================================
📘 JAVASCRIPT — FOR...OF LOOP & MAPS
=================================================== */

/*
The `for...of` loop is used to iterate over **iterable objects** 
like Arrays, Strings, Maps, Sets, etc.
⚠️ It does NOT work on plain objects directly.
*/


// ===================================================
// 1️⃣ for...of with Arrays
// ===================================================

const arr = [1, 2, 3, 4, 5];

for (const num of arr) {
    console.log(num);
}

/*
🧩 EXPLANATION:
Iterates through each element of the array directly.
Output:
1
2
3
4
5
*/


// ===================================================
// 2️⃣ for...of with Strings
// ===================================================

const greeting = "Hello World!";

for (const ch of greeting) {
    console.log(ch);
}

/*
🧩 EXPLANATION:
Iterates character-by-character through a string.
Output:
H
e
l
l
o
 (space)
W
o
r
l
d
!
*/


// ===================================================
// 3️⃣ MAPS in JavaScript
// ===================================================

/*
🧠 Map stores key-value pairs and remembers insertion order.
→ Keys must be unique.
→ Both key and value can be of any data type.
*/

const map = new Map();

map.set('IN', "India");
map.set('USA', "United States of America");
map.set('Fr', "France");
map.set('IN', "India"); // Duplicate key ignored (only unique keys are stored)


 console.log(map); // Uncomment to view entire Map structure

/*
🧩 OUTPUT (Map object)
Map(3) {
  'IN'  => 'India',
  'USA' => 'United States of America',
  'Fr'  => 'France'
}
*/


// ===================================================
// 4️⃣ Iterating over a Map (for...of)
// ===================================================

// (a) Get full entries [key, value]
for (const [key, value] of map) {
    console.log(key, ":-", value);
}

/*
🧩 OUTPUT:
IN :- India
USA :- United States of America
Fr :- France
*/


// ===================================================
// 5️⃣ for...of with Objects ❌ (Not Iterable)
// ===================================================

const myObject = {
    game1: 'NFS',
    game2: 'Spiderman'
};

/*
⚠️ Plain objects are NOT iterable with for...of
for (const [key, value] of myObject) { ... } ❌ will throw TypeError
*/

// Example of invalid usage:
// for (const [key, value] of myObject) {
//     console.log(key, ':-', value);
// }

/*
🧩 FIX:
Use Object.entries(), Object.keys(), or Object.values()
*/

// ✅ Correct way using Object.entries()
for (const [key, value] of Object.entries(myObject)) {
    console.log(key, ":-", value);
}

/*
🧩 OUTPUT:
game1 :- NFS
game2 :- Spiderman
*/


/* ===================================================
🧠 SUMMARY:
-----------------------------------------------------
✔ for...of → Iterates over iterable objects (Array, String, Map, Set)
❌ Not for plain Objects (use Object.entries() instead)
✔ Map → Stores unique key-value pairs, maintains insertion order
-----------------------------------------------------
✅ Syntax:
for (const element of iterable) { ... }
for (const [key, value] of map) { ... }
=================================================== */
