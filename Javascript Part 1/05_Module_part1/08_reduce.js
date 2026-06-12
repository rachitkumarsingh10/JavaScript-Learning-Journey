/* ===================================================
📘 JAVASCRIPT reduce() METHOD
=================================================== */

/* ===================================================
1️⃣ WHAT IS reduce() ?
-----------------------------------------------------
✅ reduce() is used to reduce an array into
a single value

Examples:
✔ Sum of numbers
✔ Product of numbers
✔ Total cart price
✔ Counting values
=================================================== */


/* ===================================================
2️⃣ BASIC reduce() EXAMPLE
-----------------------------------------------------
✅ Adding all array elements
=================================================== */

const myNums = [1, 2, 3];

const mytotal = myNums.reduce(function (acc, cur_val) {

    console.log(`the value ${acc} and ${cur_val}`);

    return acc + cur_val;

}, 0);

console.log(mytotal);


/*
🧩 EXPLANATION:
-----------------------------------------------------
reduce() parameters:
1️⃣ acc      → accumulator
2️⃣ cur_val  → current value

0 → Initial value of accumulator
-----------------------------------------------------

STEP-BY-STEP:

Initial acc = 0

Iteration 1:
acc = 0
cur_val = 1
return 0 + 1 = 1

Iteration 2:
acc = 1
cur_val = 2
return 1 + 2 = 3

Iteration 3:
acc = 3
cur_val = 3
return 3 + 3 = 6

FINAL OUTPUT:
6
*/


/* ===================================================
3️⃣ reduce() USING ARROW FUNCTION
-----------------------------------------------------
✅ Short and modern syntax
=================================================== */

const mytotal2 = myNums.reduce(
    (acc, cur_val) => acc + cur_val,
    0
);

console.log(mytotal2);


/*
🧩 EXPLANATION:
- Works same as previous example
- Cleaner syntax using arrow function

OUTPUT:
6
*/


/* ===================================================
4️⃣ REAL-WORLD EXAMPLE → SHOPPING CART
-----------------------------------------------------
✅ Very commonly used in e-commerce applications
=================================================== */

const shoppingCart = [
    {
        itemName: "js course",
        price: 2999
    },
    {
        itemName: "py course",
        price: 999
    },
    {
        itemName: "mobile dev course",
        price: 5999
    },
    {
        itemName: "data science course",
        price: 12999
    },
];


/* ===================================================
5️⃣ CALCULATING TOTAL CART PRICE
=================================================== */

const priceToPay = shoppingCart.reduce(
    (acc, item) => acc + item.price,
    0
);

console.log(priceToPay);


/*
🧩 EXPLANATION:
-----------------------------------------------------
acc  → stores running total
item → current object

item.price → accesses price property
-----------------------------------------------------

CALCULATION:

0 + 2999  = 2999
2999 + 999 = 3998
3998 + 5999 = 9997
9997 + 12999 = 22996

FINAL OUTPUT:
22996
*/


/* ===================================================
6️⃣ reduce() SYNTAX
=================================================== */

/*
array.reduce((accumulator, currentValue) => {

    return updatedAccumulator;

}, initialValue)
*/


/* ===================================================
7️⃣ IMPORTANT POINTS
-----------------------------------------------------
✅ reduce() returns SINGLE value
✅ Original array is NOT modified
✅ Initial value is optional
✅ Commonly used for totals and calculations
=================================================== */


/* ===================================================
🧠 SUMMARY
-----------------------------------------------------
✅ reduce()
→ Converts array into single value

✅ Parameters:
1️⃣ acc      → accumulator
2️⃣ cur_val  → current value

✅ Used for:
✔ Sum
✔ Total price
✔ Counting
✔ Data aggregation

FLOW:
Array Elements
   ↓
Accumulator stores running result
   ↓
Final single value returned

OUTPUT:
6
22996
=================================================== */