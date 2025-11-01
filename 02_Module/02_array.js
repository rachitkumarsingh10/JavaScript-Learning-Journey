// ====================================================
// 5️⃣ ADVANCED ARRAY OPERATIONS
// ====================================================

const marvel_heroes = ["thor", "ironman", "spiderman"];
const dc_heroes = ["superman", "flash", "batman"];

// ====================================================
// 🔹 push() → Adds one array INSIDE another array (nested array)
// → Does modify original arrays
// ====================================================

marvel_heroes.push(dc_heroes); 
console.log("After push:", marvel_heroes);  
// 👉 ["thor", "ironman", "spiderman", ["superman", "flash", "batman"]]

// Accessing elements inside nested array
console.log("marvel_heroes[3][1] →", marvel_heroes[3][1]);  
// 👉 "flash" (2nd element of dc_heroes inside marvel_heroes)

// ====================================================
// 🔹 concat() → Joins two arrays, returns a NEW array
// → Does NOT modify original arrays
// ====================================================
const marvel_heroes_c = ["thor", "ironman", "spiderman"];
const dc_heroes_c = ["superman", "flash", "batman"];

const allHeroes = marvel_heroes_c.concat(dc_heroes_c);

console.log("Using concat →", allHeroes);  
// 👉 ["thor", "ironman", "spiderman", "superman", "flash", "batman"]

console.log("Original marvel_heroes_c →", marvel_heroes_c);
// 👉 ["thor", "ironman", "spiderman"]
console.log("Original dc_heroes_c →", dc_heroes_c);
// 👉 ["superman", "flash", "batman"]


// ====================================================
// 🔹 Spread Operator (...) → Easier, modern way to merge arrays
// ====================================================

const all_new_heroes = [...marvel_heroes, ...dc_heroes];
console.log("Using spread (...) →", all_new_heroes);  
// 👉 ["thor","ironman","spiderman",["superman","flash","batman"],"superman","flash","batman"]

// ====================================================
// 🔹 flat(depth) → Flattens nested arrays into a single array
// depth: how deep to flatten (Infinity = fully)
// ====================================================

const another_array = [1, 2, 3, [4, 5, 6], 7, [6, 7, [4, 5]]];
const use_another_array = another_array.flat(Infinity);
console.log("After flat(Infinity) →", use_another_array);  
// 👉 [1, 2, 3, 4, 5, 6, 7, 6, 7, 4, 5]

// ====================================================
// 🔹 Array.isArray() → Checks if given value is an array
// ====================================================

console.log("Array.isArray('Rachit') →", Array.isArray("Rachit"));  
// 👉 false

// ====================================================
// 🔹 Array.from() → Converts iterable (like string) into an array
// ====================================================

console.log("Array.from('Rachit') →", Array.from("Rachit"));  
// 👉 ['R', 'a', 'c', 'h', 'i', 't']

// ⚠️ Interesting case: Object passed to Array.from()
// → It needs to be iterable (like a string or array-like object)
// → So this returns an empty array []
console.log("Array.from({name:'Rachit'}) →", Array.from({ name: "Rachit" }));  
// 👉 []

// ====================================================
// 🔹 Array.of() → Creates array from given set of values
// ====================================================

let score1 = 100;
let score2 = 200;
let score3 = 300;

console.log("Array.of(score1, score2, score3) →", Array.of(score1, score2, score3));  
// 👉 [100, 200, 300]

// ====================================================
// 🧠 Summary Notes
// ====================================================
// push()     → Adds array as element inside another (nested)
// concat()   → Combines arrays → returns new array
// spread(...)→ Combines arrays → simpler syntax (modern way)
// flat()     → Flattens nested arrays
// isArray()  → Checks if value is array
// from()     → Converts iterable (like string) → array
// of()       → Creates array from given values
// ====================================================

