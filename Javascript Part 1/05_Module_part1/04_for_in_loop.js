
/* ===================================================
📘 JAVASCRIPT FOR...IN LOOP
=================================================== */

/* ===================================================
1️⃣ FOR...IN LOOP with OBJECTS
-----------------------------------------------------
✅ Used to iterate over object properties (keys)
✅ Returns the KEY of the object
=================================================== */

const myObject = {
    js: "javascript",
    cpp: "C++",
    rb: "ruby",
    swift: "swift by apple"
};

// Loop through object keys
for (const key in myObject) {
    console.log(`${key} : - ${myObject[key]}`);
}

/*
🧩 EXPLANATION:
- for...in loop accesses object keys one by one

Iterations:
1️⃣ key = js     → javascript
2️⃣ key = cpp    → C++
3️⃣ key = rb     → ruby
4️⃣ key = swift  → swift by apple

✅ myObject[key]
- Used to access the value of the current key
- This is called Bracket Notation
*/


/* ===================================================
2️⃣ FOR...IN LOOP with ARRAYS
-----------------------------------------------------
✅ Can also iterate over arrays
⚠️ Returns INDEX values, not actual elements
=================================================== */

const programming = ["js", "rb", "py", "java", "cpp"];

// Loop through array indexes
for (const key in programming) {

    // console.log(key)
    // Prints index values: 0,1,2,3,4

    console.log(programming[key]);
}

/*
🧩 EXPLANATION:
- Array indexes are returned by for...in loop

Iterations:
1️⃣ key = 0 → js
2️⃣ key = 1 → rb
3️⃣ key = 2 → py
4️⃣ key = 3 → java
5️⃣ key = 4 → cpp

⚠️ Important:
- 'key' contains INDEX values
- programming[key] accesses actual array elements
*/


/* ===================================================
3️⃣ WHY FOR...IN IS MOSTLY USED FOR OBJECTS
-----------------------------------------------------
✅ Best for objects
⚠️ Not recommended for arrays in real projects
=================================================== */

/*
Reason:
- Arrays are ordered collections
- for...in may behave unexpectedly if extra properties are added

✅ Better loop for arrays:
→ for...of
→ forEach()
*/


/* ===================================================
4️⃣ FOR...IN DOES NOT WORK PROPERLY WITH MAP
-----------------------------------------------------
⚠️ for...in loop is not used with Map objects
=================================================== */

const map = new Map();

map.set("IN", "India");
map.set("USA", "United States");

// This will NOT work as expected
for (const key in map) {
    console.log(key);
}

/*
🧩 EXPLANATION:
- Map is not iterable using for...in
- for...in works with enumerable object properties
- Map should be iterated using for...of
*/


/* ===================================================
✅ CORRECT WAY TO ITERATE MAP
=================================================== */

for (const [key, value] of map) {
    console.log(key, ":-", value);
}

/*
OUTPUT:
IN :- India
USA :- United States
*/


/* ===================================================
🧠 SUMMARY
-----------------------------------------------------
✅ for...in
→ Used mainly for OBJECTS
→ Returns KEYS / INDEXES

✅ Objects
→ key gives property names

✅ Arrays
→ key gives index values

⚠️ Not recommended for arrays in production

❌ Not suitable for Map

✅ Use for...of for arrays and maps
=================================================== */



