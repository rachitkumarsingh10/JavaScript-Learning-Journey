// ====================================================
// 1️⃣ FUNCTIONS IN JAVASCRIPT – BASICS & USE CASES
// ====================================================


// ====================================================
// 🔹 Simple console outputs (without function)
// ====================================================

console.log("R");
console.log("A");
console.log("C");
console.log("H");
console.log("I");
console.log("T");

// 👉 Problem: Code repeats — not reusable.


// ====================================================
// 🔹 Defining and Calling a Function
// ====================================================

function sayMyName() {
    console.log("R");
    console.log("A");
    console.log("C");
    console.log("H");
    console.log("I");
    console.log("T");
}

sayMyName();
/* Output:
R
A
C
H
I
T
*/
// ✅ Summary: sayMyName() is a reusable function that prints your name.


// ====================================================
// 🔹 Function with Parameters (No return)
// ====================================================

function addTwoNumbers(number1, number2) { // number1 & number2 → parameters
    console.log(number1 + number2);
      // no return statement
}

addTwoNumbers(3, 4);    // Output: 7
addTwoNumbers(3, "a");  // Output: 3a (string concatenation)

const result1 = addTwoNumbers(3, 4);
console.log("Result", result1);
// Output: 
// 7
// Result undefined
// ⚠️ Because there’s no 'return', JS automatically returns 'undefined'.


// ====================================================
// 🔹 Function with Return Statement
// ====================================================

function addTwoNumbers1(number1, number2) {
    let result = number1 + number2;
    return result;  // Sends the value back to caller
    console.log("Work Done "); // ❌ Unreachable code
}

const result2 = addTwoNumbers1(3, 4);
console.log("Result", result2);  // Output: Result 7
// ✅ Summary: This function returns the sum instead of just printing it.


// ====================================================
// 🔹 Function Returning a Message
// ====================================================

function loginUserMessage(username) {     // can also apply default value (username= "ram")
    return `${username} just logged In`;
}

console.log(loginUserMessage("Rachit"));  // Output: Rachit just logged In
console.log(loginUserMessage(""));        // Output:  just logged In
console.log(loginUserMessage());          // Output: undefined just logged In
// ⚠️ No argument → username = undefined
// ✅ Summary: Returns a custom message using template literals.


// ====================================================
// 🔹 Function with Condition (Input Validation)
// ====================================================

function loginUserMessage1(username) {   
    if (username === undefined) {  // or simply: if(!username)
        console.log("Please Enter a Username");
        return; // stops further execution
    }
    return `${username} just logged In`;
}

console.log(loginUserMessage1());
// Output:
// Please Enter a Username
// undefined
// ✅ Summary: Handles missing inputs gracefully.


// ====================================================
// 🧠 SUMMARY NOTES
// ====================================================
// sayMyName()        → Prints text multiple times (reusable block)
// addTwoNumbers()    → Takes parameters, logs sum (no return)
// addTwoNumbers1()   → Returns sum (using 'return' keyword)
// loginUserMessage() → Returns a string message
// loginUserMessage1()-> Uses condition to validate input
//
// ⚙️ Concepts Covered:
// - Parameters vs Arguments
// - return keyword
// - undefined return type
// - Input validation using if()
// ====================================================










