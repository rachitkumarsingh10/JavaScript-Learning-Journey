/* ===================================================
📘 JAVASCRIPT map() & filter() CHAINING
=================================================== */

/* ===================================================
1️⃣ ORIGINAL ARRAY
-----------------------------------------------------
✅ Array containing numbers from 1 to 10
=================================================== */

const myNumers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];


/* ===================================================
2️⃣ BASIC map() EXAMPLE
-----------------------------------------------------
✅ map() creates a NEW array
✅ Used to transform array elements
=================================================== */

// const newNums = myNumers.map((num) => {
//     return num + 10;
// });

/*
🧩 EXPLANATION:
- Adds 10 to every element

OUTPUT:
[11, 12, 13, 14, 15, 16, 17, 18, 19, 20]
*/


/* ===================================================
3️⃣ METHOD CHAINING
-----------------------------------------------------
✅ Multiple array methods can be chained together
✅ Output of one method becomes input of next method
=================================================== */

const newNums = myNumers
    .map((num) => num * 10)     // Step 1
    .map((num) => num + 1)      // Step 2
    .filter((num) => num >= 40); // Step 3

console.log(newNums);


/* ===================================================
4️⃣ STEP-BY-STEP EXECUTION
=================================================== */

/*
-----------------------------------------------------
🔹 STEP 1 → map((num) => num * 10)
-----------------------------------------------------

Original Array:
[1,2,3,4,5,6,7,8,9,10]

After Multiplication:
[10,20,30,40,50,60,70,80,90,100]
*/


/*
-----------------------------------------------------
🔹 STEP 2 → map((num) => num + 1)
-----------------------------------------------------

Previous Array:
[10,20,30,40,50,60,70,80,90,100]

After Adding 1:
[11,21,31,41,51,61,71,81,91,101]
*/


/*
-----------------------------------------------------
🔹 STEP 3 → filter((num) => num >= 40)
-----------------------------------------------------

Previous Array:
[11,21,31,41,51,61,71,81,91,101]

Filter Condition:
Keep numbers greater than or equal to 40

Final Output:
[41,51,61,71,81,91,101]
*/


/* ===================================================
5️⃣ WHAT IS map() ?
-----------------------------------------------------
✅ Creates a NEW transformed array
✅ Does not modify original array
✅ Returns same number of elements
=================================================== */

/*
Syntax:

array.map((value) => {
    return modifiedValue;
})
*/


/* ===================================================
6️⃣ WHAT IS filter() ?
-----------------------------------------------------
✅ Used to filter elements based on condition
✅ Returns only matching elements
=================================================== */

/*
Syntax:

array.filter((value) => {
    return condition;
})
*/


/* ===================================================
7️⃣ METHOD CHAINING BENEFITS
-----------------------------------------------------
✅ Cleaner code
✅ Easy readability
✅ Functional programming style
✅ Avoids unnecessary variables
=================================================== */


/* ===================================================
🧠 SUMMARY
-----------------------------------------------------
✅ map()
→ Transforms array elements
→ Returns NEW array

✅ filter()
→ Filters elements based on condition

✅ Chaining
→ Multiple methods connected together

FLOW:
Original Array
   ↓
map() → multiply by 10
   ↓
map() → add 1
   ↓
filter() → keep values >= 40
   ↓
Final Result

OUTPUT:
[41, 51, 61, 71, 81, 91, 101]
=================================================== */
