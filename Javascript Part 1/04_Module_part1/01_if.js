// ====================================================
// 1️⃣ BASIC IF STATEMENT
// ====================================================

// Executes the block only if the condition is true
if (true) {
    console.log("Execute"); // ✅ Will print because condition is true
}

// Will NOT execute because the condition is false
if (false) {
    console.log("Not Execute"); // ❌ Won’t print
}


// ====================================================
// 2️⃣ IF CONDITION WITH VARIABLE
// ====================================================

const userloggedIn = true;

// If user is logged in, show a message
if (userloggedIn) {
    console.log("Logged In"); // ✅ Condition true, executes
}


// ====================================================
// 3️⃣ COMPARISON OPERATORS: == vs ===
// ====================================================
// ==  → Compares values (performs type conversion)
// === → Compares values + data types (strict equality)

if (2 == "2") {
    console.log("Execute"); // ✅ true because values are same (type ignored)
}

if (2 === "2") {
    console.log("Execute"); // ❌ false because number ≠ string
}


// ====================================================
// 4️⃣ IF-ELSE STATEMENT
// ====================================================
// Used when you want one block to run if condition is true,
// and another if it’s false.

const temperature = 40;

if (temperature === 40) {
    console.log("less than 50"); // ✅ Executes because condition is true
} else {
    console.log("temperature is greater than 50");
}


// ====================================================
// 5️⃣ COMPARISON OPERATORS LIST
// ====================================================
// <   : Less than
// >   : Greater than
// <=  : Less than or equal to
// >=  : Greater than or equal to
// ==  : Equal (loose)
// !=  : Not equal (loose)
// === : Equal (strict - checks data type)
// !== : Not equal (strict)


// ====================================================
// 6️⃣ BLOCK SCOPE INSIDE IF
// ====================================================
// Variables declared with let/const inside {} are block-scoped.

const score = 200;

if (score > 100) {
    let power = "fly";
    console.log(`User power: ${power}`); // ✅ Accessible here
}

// console.log(`User power: ${power}`); // ❌ Error — 'power' is not defined outside block


// ====================================================
// 7️⃣ SHORT SYNTAX FOR SINGLE LINE IF
// ====================================================
// You can write single-line if statements without {}

const balance = 1000;

if (balance > 500) console.log("test"), console.log("test2");
// ✅ Both will execute because of comma operator
// But ⚠️ avoid this syntax — reduces readability


// ====================================================
// 8️⃣ IF-ELSE IF-ELSE (NESTED CONDITIONS)
// ====================================================

if (balance < 500) {
    console.log("less than 500");
} else if (balance < 750) {
    console.log("less than 750");
} else if (balance < 900) {
    console.log("less than 900");
} else {
    console.log("less than 1200"); // ✅ Executes
}


// ====================================================
// 9️⃣ LOGICAL OPERATORS (AND &&, OR ||)
// ====================================================

const userLoggedIn = true;
const debitCard = true;
const loggedInFromGoogle = false;
const loggedInFromEmail = true;

// && → All conditions must be true
if (userLoggedIn && debitCard && 2 == 3) {
    console.log("Allow to buy course"); // ❌ false because 2 == 3 is false
}

// || → Any one condition true is enough
if (loggedInFromGoogle || loggedInFromEmail) {
    console.log("User logged in"); // ✅ true because one is true
}


// ====================================================
// 🧠 SUMMARY NOTES
// ====================================================
// 🔸 'if' executes when condition is true
// 🔸 'else' executes when 'if' is false
// 🔸 'else if' checks multiple conditions
// 🔸 '==' compares value only
// 🔸 '===' compares value + type
// 🔸 '&&' requires all true
// 🔸 '||' requires at least one true
// 🔸 Always use {} for readability
// ====================================================
