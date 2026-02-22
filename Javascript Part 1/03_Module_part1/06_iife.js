// ====================================================
// 1️⃣ IMMEDIATELY INVOKED FUNCTION EXPRESSIONS (IIFE)
// ====================================================
// 🔹 Definition:
// IIFE (Immediately Invoked Function Expression) is a function 
// that runs immediately after it is defined.
// 
// 🔹 Purpose:
// ✅ To avoid polluting the global scope
// ✅ To execute code immediately
// ✅ To create a private scope for variables
// ====================================================


// ====================================================
// 🔸 Regular Function Example (Normal Execution)
// ====================================================
// This is a normal function call — must be invoked manually.

function chai() {
    console.log(`DB CONNECTED`);
}
chai(); // Manually called here

// ✅ Note: Always end with a semicolon (;) before starting a new IIFE.
// If not, JS may treat the next IIFE as part of the previous statement.


// ====================================================
// 🔹 Named IIFE
// ====================================================
// Syntax: (function functionName() { ... })();
// ✅ The function is declared and invoked immediately.
// ✅ Useful when you want a function with a name (for debugging).

(function chai1() {
    console.log(`DB CONNECTED`);
})(); // <-- This semicolon ends the IIFE statement properly

// ✅ Summary:
// ( ... ) → Wraps function into an expression
// () → Immediately invokes the expression
// ; → Ends the IIFE (important when multiple IIFEs are used)


// ====================================================
// 🔹 Arrow Function IIFE
// ====================================================
// You can also create an IIFE using arrow function syntax.

((name) => {
    console.log(`Arrow DB Connected by ${name}`);
})('Rachit');

// ✅ Here:
// (name) => { ... }  → Arrow function
// ('Rachit')         → Immediately invoked with argument


// ====================================================
// 🧠 SUMMARY NOTES
// ====================================================
// 🔸 IIFE = Immediately Invoked Function Expression
// 🔸 Purpose = Avoid global scope pollution
// 🔸 Syntax = (function(){ ... })();
// 🔸 Must end with ';' when followed by another statement
// 🔸 Works with both regular and arrow functions
// ====================================================








