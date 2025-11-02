/* ===================================================
📘 JAVASCRIPT LOOPS - WHILE & DO-WHILE
=================================================== */

/* ===================================================
1️⃣ WHILE LOOP (Entry Controlled Loop)
-----------------------------------------------------
✅ The condition is checked *before* each iteration.
✅ Loop runs only if the condition is true.
=================================================== */

let index = 1; // initialization

while (index <= 10) { // condition → runs while true
    console.log(`Value of index is ${index}`);
    index = index + 2; // increment by 2
}

/*
🧩 EXPLANATION:
- Starts from 1
- Prints values: 1, 3, 5, 7, 9
- Stops when index > 10 (condition becomes false)
*/


/* ===================================================
2️⃣ WHILE LOOP with ARRAYS
-----------------------------------------------------
✅ Commonly used to iterate through array elements
when index-based access is needed.
=================================================== */

let myArray = ['Flash', 'Batman', 'Superman']; // array of strings
let arr = 0; // start index

while (arr < myArray.length) { // runs while index < array size
    console.log(`Value is ${myArray[arr]}`); // access element
    arr = arr + 1; // move to next index
}

/*
🧩 EXPLANATION:
- myArray.length = 3
- Iterations:
  1️⃣ arr=0 → Flash
  2️⃣ arr=1 → Batman
  3️⃣ arr=2 → Superman
- Stops when arr=3 (condition fails)
*/


/* ===================================================
3️⃣ DO-WHILE LOOP (Exit Controlled Loop)
-----------------------------------------------------
✅ Executes the loop body *at least once* 
   (even if condition is false initially).
✅ Condition is checked after executing the code block.
=================================================== */

let score = 1; // initialization

do {
    console.log(`Value of score is ${score}`); // executes first
    score = score + 1; // increment
} while (score <= 5); // condition checked after execution

/*
🧩 EXPLANATION:
- Starts with score=1
- Prints: 1, 2, 3, 4, 5
- Even if score > 5 initially, 
  loop would run once before checking the condition.
*/


/* ===================================================
🧠 SUMMARY:
-----------------------------------------------------
WHILE → Checks condition first → may run 0 or more times  
DO-WHILE → Runs once before checking condition → always runs at least 1 time  
Used for → Repetitive tasks when number of iterations is not fixed
=================================================== */
