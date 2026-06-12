/* ===================================================
📘 JAVASCRIPT forEach() LOOP
=================================================== */

/* ===================================================
1️⃣ WHAT IS forEach() ?
-----------------------------------------------------
✅ forEach() is an array method
✅ Used to iterate through array elements
✅ Executes a callback function once for each element
✅ Mostly used for arrays
=================================================== */

const coding = ["js", "rb", "py", "java", "cpp"];


/* ===================================================
2️⃣ BASIC forEach() with NORMAL FUNCTION
-----------------------------------------------------
✅ Callback function runs automatically for every item
=================================================== */

// coding.forEach(function (item) {
//     console.log(item);
// });

/*
🧩 EXPLANATION:
- function runs once for every element
- item contains current array value

OUTPUT:
js
rb
py
java
cpp
*/


/* ===================================================
3️⃣ FUNCTION WITH NAME
-----------------------------------------------------
✅ A separate function can also be passed
=================================================== */

// function printme(item) {
//     console.log(item);
// }

// coding.forEach(printme);

/*
🧩 EXPLANATION:
- printme function reference is passed
- forEach() automatically calls function for each item

OUTPUT:
js
rb
py
java
cpp
*/


/* ===================================================
4️⃣ forEach() with ARROW FUNCTION
-----------------------------------------------------
✅ Modern and most commonly used syntax
=================================================== */

// coding.forEach((item) => {
//     console.log(item);
// });

/*
🧩 EXPLANATION:
- Arrow function works same as normal function
- Cleaner and shorter syntax
*/


/* ===================================================
5️⃣ forEach() PARAMETERS
-----------------------------------------------------
✅ forEach() provides:
   1. item  → current value
   2. index → current index
   3. arr   → complete array
=================================================== */

coding.forEach((item, index, arr) => {
    console.log(item, index, arr);
});

/*
🧩 EXPLANATION:

Iterations:
1️⃣ js    0   [ 'js', 'rb', 'py', 'java', 'cpp' ]
2️⃣ rb    1   [ 'js', 'rb', 'py', 'java', 'cpp' ]
3️⃣ py    2   [ 'js', 'rb', 'py', 'java', 'cpp' ]
4️⃣ java  3   [ 'js', 'rb', 'py', 'java', 'cpp' ]
5️⃣ cpp   4   [ 'js', 'rb', 'py', 'java', 'cpp' ]

✅ item  → current element
✅ index → position of element
✅ arr   → entire original array
*/


/* ===================================================
6️⃣ forEach() with ARRAY OF OBJECTS
-----------------------------------------------------
✅ Very commonly used in real-world projects
=================================================== */

const myCoding = [
    {
        filename: "java",
        filelang: "java"
    },
    {
        filename: "Python",
        filelang: "py"
    },
    {
        filename: "C++",
        filelang: "cpp"
    }
];

myCoding.forEach((item) => {
    console.log(item.filelang);
});

/*
🧩 EXPLANATION:
- item represents each object
- item.filelang accesses object property

Iterations:
1️⃣ java
2️⃣ py
3️⃣ cpp
*/


/* ===================================================
7️⃣ IMPORTANT POINTS ABOUT forEach()
-----------------------------------------------------
✅ Used only with arrays
✅ Executes callback for every element
✅ Does NOT return a new array
✅ Cannot use break or continue directly
=================================================== */


/* ===================================================
🧠 SUMMARY
-----------------------------------------------------
✅ forEach()
→ Array iteration method

✅ Callback Function
→ Runs once for every element

✅ Parameters
→ item, index, array

✅ Commonly used with:
→ Arrays
→ Array of Objects

⚠️ forEach() does not return values
⚠️ Mainly used for printing or performing actions
=================================================== */