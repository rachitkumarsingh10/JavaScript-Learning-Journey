// ====================================================
// 1️⃣ FUNCTION PARAMETERS, REST OPERATOR & OBJECT HANDLING
// ====================================================


// ====================================================
// 🔹 Rest Operator (...) Example
// ====================================================
// The rest operator collects all remaining arguments into an array.
// It can also be used as the spread operator based on the use case.

function calculateCartPrice(...num1) {
    return num1; // Returns all values passed as an array
}

console.log(calculateCartPrice(200, 400, 500)); // Output: [200, 400, 500]
console.log(calculateCartPrice(200));           // Output: [200]

// ✅ Summary: Here, ...num1 captures all given arguments into an array.


// ====================================================
// 🔹 Rest Operator with Additional Parameters
// ====================================================

function calculateCartPrice1(val1, val2, ...num1) {
    return num1;
}

console.log(calculateCartPrice1(200, 400, 500, 2000));
// Output: [500, 2000]

// ✅ Explanation:
// val1 = 200
// val2 = 400
// num1 = [500, 2000]
// ✅ Summary: The rest operator collects extra arguments *after* the first two.


// ====================================================
// 🔹 Passing an Object to a Function
// ====================================================

const user = {
    username: "Rachit",
    price: 199
};

function handleObject(anyobject) {
    console.log(`I am ${anyobject.username} and the shirt price is ${anyobject.price}`);
}

handleObject(user);
// Output: I am Rachit and the shirt price is 199

// Passing object directly as argument
handleObject({ username: "Ram", price: 399 });
// Output: I am Ram and the shirt price is 399

// ✅ Summary: Objects can be passed directly or through variables as function arguments.


// ====================================================
// 🔹 Passing an Array to a Function
// ====================================================

const myArray = [200, 400, 100, 650];

function returnSecondValue(getArray) {
    return getArray[1];
}

console.log(returnSecondValue(myArray));     // Output: 400
console.log(returnSecondValue([200, 400, 500])); // Output: 400

// ✅ Summary: Arrays can be passed as arguments, and elements accessed via index.
 

// ====================================================
// 🧠 SUMMARY NOTES
// ====================================================
// 🔸 Rest Operator (...)  → Collects remaining parameters into an array
// 🔸 Spread Operator (...) → Expands arrays or objects (used differently)
// 🔸 Object Parameter      → You can pass objects to functions
// 🔸 Array Parameter       → You can pass arrays and access elements
//
// ✅ Example Recap:
// calculateCartPrice(200,400,500) → [200,400,500]
// calculateCartPrice1(200,400,500,2000) → [500,2000]
// handleObject({username:"Ram",price:399}) → Prints user info
// returnSecondValue([200,400,500]) → 400
// ====================================================




