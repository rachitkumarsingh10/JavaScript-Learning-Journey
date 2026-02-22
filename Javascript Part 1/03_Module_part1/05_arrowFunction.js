// ====================================================
// 1️⃣ THE 'this' KEYWORD, FUNCTION CONTEXT & ARROW FUNCTIONS
// ====================================================


// ====================================================
// 🔹 Object with Method Using 'this'
// ====================================================
// 'this' refers to the *current object context*.
// Inside a method (function inside an object), 'this' points to that object.

const user1 = {
    username: "Rachit Kumar Singh",
    price: 999,

    welcomeMessage: function () {
        console.log(`${this.username}, welcome to the website!`);
        console.log(this); // 'this' points to the 'user1' object here
    }
};

user1.welcomeMessage();

// 🔸 Changing context value
user1.username = "Jalhandar";
user1.welcomeMessage();

// In Node.js → 'this' in global scope = {} (empty object)
// In browser → 'this' in global scope = window object
console.log(this);


// ====================================================
// 🔹 'this' in Regular Function (Not in Object)
// ====================================================
// In normal functions, 'this' refers to the *global object* in browser (window)
// and is *undefined* in Node.js strict mode.

function chai() {
    console.log(this); // Outputs global or undefined depending on environment
}
chai();


// ====================================================
// 🔹 'this' Does NOT Work Inside Regular Function Variables
// ====================================================
// 'this' inside a regular function does not access local variables.

function chai1() {
    let username = "Rachit";
    console.log(this.username); // ❌ undefined — 'this' doesn’t refer to local variable
}
chai1();

const chai2 = function () {
    let username = "Rachit Kumar Singh";
    console.log(this.username); // ❌ undefined
};
chai2();


// ====================================================
// 🔹 'this' in Arrow Function
// ====================================================
// Arrow functions do not have their own 'this'.
// They inherit 'this' from their surrounding (lexical) scope.

const chai3 = () => {
    let username = "Rachit Kumar Singh";
    console.log(this.username); // ❌ undefined — arrow functions don't bind 'this'
    console.log(this); // In Node.js → {}, In browser → window/global scope
};
chai3();


// ====================================================
// 2️⃣ ARROW FUNCTION BASICS & RETURN TYPES
// ====================================================

// 🔹 Syntax
// const functionName = (parameters) => { statements }

// ====================================================
// 🔸 Explicit Return Example (Using 'return')
// ====================================================
// Must use 'return' keyword when using { }

const addTwo = (num1, num2) => {
    return num1 + num2;
};
console.log(addTwo(3, 4)); // Output: 7


// ====================================================
// 🔸 Implicit Return Example
// ====================================================
// No 'return' keyword needed when using ( )
// Automatically returns the evaluated expression.

const addTwo1 = (num1, num2) => num1 + num2;
// Or: const addTwo1 = (num1, num2) => (num1 + num2)
console.log(addTwo1(3, 7)); // Output: 10

// ✅ Tip:
// () → Implicit return (no need for 'return')
// {} → Explicit return (must use 'return')


// ====================================================
// 🔸 Returning an Object from Arrow Function
// ====================================================
// Must wrap object in ( ) to return it implicitly.

const addTwo2 = (num1, num2) => ({ username: "Raj" });
console.log(addTwo2(3, 4)); // Output: { username: "Raj" }

// 🔸 Without ( ), JS thinks { } is a function block and throws an error.


// ====================================================
// 3️⃣ FOR EACH FUNCTION (Next Topic)
// ====================================================
// Example (commented):
// const myArray = [2, 43, 5, 35, 3];
// myArray.forEach((item) => console.log(item));
// ====================================================


// ====================================================
// 🧠 SUMMARY NOTES
// ====================================================
// 🔸 'this' in object method → Refers to that object
// 🔸 'this' in regular function → Global (window/undefined)
// 🔸 'this' in arrow function → Inherits from parent scope
// 🔸 Arrow function → Short, clean, and good for callbacks
// 🔸 Implicit return → No 'return' keyword, use ( )
// 🔸 Explicit return → Use { } and 'return'
// 🔸 Object return → Must wrap object with ( )
// ====================================================
