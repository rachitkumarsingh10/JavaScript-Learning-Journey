// ====================================================
// 🌟 JAVASCRIPT FOR LOOP — COMPLETE GUIDE
// ====================================================
// 'for' loops are used to execute a block of code repeatedly
// until a specified condition is false.
// Syntax:
// for(initialization; condition; increment/decrement) {
//      // code to execute
// }
// ====================================================


// ====================================================
// 1️⃣ BASIC FOR LOOP
// ====================================================

for (let i = 1; i <= 10; i++) {
    console.log(i); // Prints numbers from 1 to 10
}


// ====================================================
// 2️⃣ FOR LOOP WITH CONDITION & MESSAGE
// ====================================================
// 'const' is used inside the loop because 'element' is
// re-created each iteration (new memory for each cycle).

for (let index = 0; index < 10; index++) {

    const element = index; // Current loop value

    if (element == 5) console.log("5 is the best"); // Condition check

    console.log(element); // Prints element each time
}


// ====================================================
// 3️⃣ NESTED FOR LOOP (LOOP INSIDE LOOP)
// ====================================================
// Outer loop runs completely for each inner loop cycle.

for (let i = 0; i <= 3; i++) {
    console.log(`Outer Loop  i = ${i}`);

    for (let j = 0; j <= 2; j++) {
        console.log(`Inner Loop  j = ${j}  (Inner loop of i = ${i})`);
    }
}


// ====================================================
// 4️⃣ LOOPING THROUGH AN ARRAY
// ====================================================
// We can loop through arrays using 'length' property.

let myArray = ["Flash", "Batman", "Superman"];

for (let index = 0; index < myArray.length; index++) {
    const element = myArray[index]; // Access each array item
    console.log(element);
}
// ✅ Output:
// Flash
// Batman
// Superman


// ====================================================
// 5️⃣ BREAK & CONTINUE KEYWORDS
// ====================================================
// 'break'   → Immediately stops the loop
// 'continue'→ Skips current iteration and continues with the next

for (let index = 1; index <= 10; index++) {

    if (index == 8) break;     // 🚫 Stops loop completely when index = 8
    if (index == 5) continue;  // ⏭ Skips printing 5

    console.log(`Value of i is ${index}`);
}

// ✅ Output:
// Value of i is 1
// Value of i is 2
// Value of i is 3
// Value of i is 4
// (5 skipped)
// Value of i is 6
// Value of i is 7
// (stops at 8)


// ====================================================
// 🧠 SUMMARY NOTES
// ====================================================
// 🔹 'for' loop = repeat a task certain number of times
// 🔹 Initialization → runs once before the loop starts
// 🔹 Condition → checked before every iteration
// 🔹 Increment → updates loop variable each time
// 🔹 Nested loops → useful for matrices, patterns
// 🔹 'break' → stops entire loop
// 🔹 'continue' → skips one iteration
// ====================================================
