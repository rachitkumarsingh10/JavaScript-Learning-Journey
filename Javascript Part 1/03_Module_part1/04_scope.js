// ====================================================
// 🔹 FUNCTION SCOPE, BLOCK SCOPE & HOISTING
// ====================================================


// ====================================================
// 1️⃣ Function Scope (Nested Functions)
// ====================================================

function one() {
    const username = "Rachit";

    function two() {
        const website = "youtube";
        console.log(username);
        // 👉 Output: Rachit
        // Explanation: Inner function 'two()' can access outer variable 'username'
    }

    // ❌ console.log(website);
    // Error: 'website' is not accessible outside the function 'two'

    two(); // calling inner function
}

one(); // calling outer function

// ✅ Output:
// Rachit


// ====================================================
// 2️⃣ Block Scope (Using if conditions)
// ====================================================

if (true) {
    const username = "Rachit";

    if (username === "Rachit") {
        const website = "Youtube";
        console.log(username + " " + website);
        // 👉 Output: Rachit Youtube
        // Explanation: Inner block can access outer block variable 'username'
    }

    // ❌ console.log(website);
    // Error: 'website' not accessible outside this inner block
}

// ❌ console.log(username);
// Error: 'username' not accessible outside the if block

// ✅ Output (from above block):
// Rachit Youtube


// ====================================================
// 3️⃣ Function Hoisting (Function Declaration)
// ====================================================

console.log(addone(5)); 
// 👉 Output: 6
// Works ✅ because 'addone' is a function declaration
// Function declarations are hoisted (stored in memory before code runs)

function addone(num) {   
    return num + 1;
}

// ✅ Output:
// 6


// ====================================================
// 4️⃣ Function Expression (Not Hoisted)
// ====================================================

// ❌ console.log(addtwo(5));
// Error if used here → Cannot access 'addtwo' before initialization
// Function expressions are NOT hoisted.

const addtwo = function(num) {    
    return num + 2;
};

console.log(addtwo(5));  
// 👉 Output: 7
// Works ✅ because function is called AFTER definition

// ✅ Output:
// 7


// ====================================================
// 🧠 SUMMARY NOTES
// ====================================================
// 🔹 Function Scope → Inner function can access outer variables
// 🔹 Block Scope → Variables inside { } are not accessible outside
// 🔹 Hoisting → Function declarations are hoisted (can be used before defined)
// 🔹 Function Expression → Not hoisted; must be used after declaration
// ====================================================




