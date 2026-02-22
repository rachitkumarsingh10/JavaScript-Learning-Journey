// ====================================================
//  JAVASCRIPT SCOPE (Global, Block, Function)
// ====================================================

// let → Block Scoped
// const → Block Scoped
// var → Function / Global Scoped
// ⚠️ If you don’t declare (like d=40), it becomes global automatically

// ====================================================
// 1️⃣ GLOBAL SCOPE
// ====================================================

let x = 10;
const y = 20;
var z = 30;

console.log("1 Global Scope:");
console.log(x); // 👉 10
console.log(y); // 👉 20
console.log(z); // 👉 30


// ====================================================
// 2️⃣ BLOCK SCOPE
// ====================================================

if (true) {
  // These exist only inside this block
  let a = 10;
  const b = 20;
  var c = 30; // var leaks out of block
  d = 40;     // ❌ undeclared → becomes global variable

  console.log("2 Inside Block:");
  console.log(a); // 👉 10
  console.log(b); // 👉 20
  console.log(c); // 👉 30
  console.log(d); // 👉 40
}


console.log("3 Outside Block:");

// console.log(a); // ❌ Error → 'a' is block scoped
// console.log(b); // ❌ Error → 'b' is block scoped
console.log(c); // ✅ Works → var is global/function scoped
console.log(d); // ⚠️ Works → becomes global because not declared


// ====================================================
// 3️⃣ GLOBAL vs LOCAL (Shadowing Example)
// ====================================================

let a = 300; // New global variable (different scope from earlier 'a' inside block)
console.log("4 Global a:", a); // 👉 300

if (true) {
  let a = 10; // Shadows outer 'a'
  console.log("Inner a (shadowed):", a); // 👉 10
}

console.log("Outer a (still global):", a); // 👉 300

// ====================================================
// 🧠 SUMMARY NOTES
// ====================================================
// 🔹 let  → Block scoped → Exists only inside { }
// 🔹 const → Block scoped → Cannot be reassigned
// 🔹 var  → Function or Global scoped → Ignores block
// 🔹 Undeclared variable (like d=40) → Becomes global (Bad Practice!)
// 🔹 Shadowing → Inner variable hides outer variable temporarily
// ====================================================
