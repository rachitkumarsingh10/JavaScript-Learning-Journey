/* ===================================================
📘 JAVASCRIPT forEach() vs filter()
=================================================== */


/* ===================================================
1️⃣ forEach() DOES NOT RETURN VALUES
-----------------------------------------------------
✅ forEach() is mainly used for iteration
❌ It does NOT return a new array
=================================================== */

const coding = ["js", "ruby", "java", "python", "cpp"];

const values = coding.forEach((item) => {

    // console.log(item)

    return item;
});

// console.log(values) // returns undefined


/*
🧩 EXPLANATION:
- forEach() executes callback for every element
- Even if we return a value inside callback,
  forEach() itself returns undefined

OUTPUT:
undefined
*/


/* ===================================================
2️⃣ WHY forEach() RETURNS undefined
-----------------------------------------------------
✅ Designed for performing actions
Examples:
✔ Printing
✔ Updating UI
✔ Database operations

❌ Not designed for creating new arrays
=================================================== */


/* ===================================================
3️⃣ filter() METHOD
-----------------------------------------------------
✅ filter() returns a NEW array
✅ Keeps elements that satisfy condition
=================================================== */

const myNums = [1,2,3,4,5,6,7,8,9,10];


/* ===================================================
4️⃣ SHORT filter() SYNTAX
=================================================== */

// const newNums = myNums.filter((nums) => nums > 4);

/*
🧩 EXPLANATION:
- Keeps only numbers greater than 4

OUTPUT:
[5,6,7,8,9,10]
*/


/* ===================================================
5️⃣ filter() WITH CURLY BRACES
-----------------------------------------------------
⚠️ When using {} you MUST use return keyword
=================================================== */

const newNums = myNums.filter((nums) => {

    return nums > 4;

});

// console.log(newNums)


/*
🧩 EXPLANATION:
-----------------------------------------------------
Without {}:
(nums) => nums > 4

With {}:
(nums) => {
   return nums > 4
}
-----------------------------------------------------

OUTPUT:
[5,6,7,8,9,10]
*/


/* ===================================================
6️⃣ USING forEach() INSTEAD OF filter()
-----------------------------------------------------
✅ Possible, but requires manual work
=================================================== */

const newNums2 = [];

myNums.forEach((nums) => {

    if (nums > 4) {

        newNums2.push(nums);

    }

});

console.log(newNums2);


/*
🧩 EXPLANATION:
- forEach() loops through every element
- if condition checks nums > 4
- Matching values are pushed manually

OUTPUT:
[5,6,7,8,9,10]
*/


/* ===================================================
7️⃣ ARRAY OF OBJECTS EXAMPLE
-----------------------------------------------------
✅ Very common in real-world applications
=================================================== */

const books = [

    { title: 'Book One', genre: 'Fiction', publish: 1981, edition: 2004 },

    { title: 'Book Two', genre: 'Non-Fiction', publish: 1992, edition: 2008 },

    { title: 'Book Three', genre: 'History', publish: 1999, edition: 2007 },

    { title: 'Book Four', genre: 'Non-Fiction', publish: 1989, edition: 2010 },

    { title: 'Book Five', genre: 'Science', publish: 2009, edition: 2014 },

    { title: 'Book Six', genre: 'Fiction', publish: 1987, edition: 2010 },

    { title: 'Book Seven', genre: 'History', publish: 1986, edition: 1996 },

    { title: 'Book Eight', genre: 'Science', publish: 2011, edition: 2016 },

    { title: 'Book Nine', genre: 'Non-Fiction', publish: 1981, edition: 1989 },

];


/* ===================================================
8️⃣ FILTER BOOKS BY GENRE
=================================================== */

let userBooks = books.filter((bk) => bk.genre === 'History');


/*
🧩 EXPLANATION:
- Keeps only books where genre = History

OUTPUT:
[
  Book Three,
  Book Seven
]
*/


/* ===================================================
9️⃣ FILTER USING MULTIPLE CONDITIONS
-----------------------------------------------------
✅ Using AND operator (&&)
=================================================== */

userBooks = books.filter((bk) => {

    return bk.publish >= 1995 && bk.genre === "History";

});

console.log(userBooks);


/*
🧩 EXPLANATION:
-----------------------------------------------------
Condition 1:
bk.publish >= 1995

Condition 2:
bk.genre === "History"

Both conditions must be TRUE
-----------------------------------------------------

Matching Book:
Book Three

OUTPUT:
[
  {
    title: 'Book Three',
    genre: 'History',
    publish: 1999,
    edition: 2007
  }
]
*/


/* ===================================================
🔟 DIFFERENCE BETWEEN forEach() & filter()
=================================================== */

/*
-----------------------------------------------------
forEach()
-----------------------------------------------------
✅ Used for iteration
✅ Performs actions
❌ Returns undefined
❌ Cannot directly create filtered array
-----------------------------------------------------

filter()
-----------------------------------------------------
✅ Returns NEW filtered array
✅ Used for conditions
✅ Cleaner and shorter
-----------------------------------------------------
*/


/* ===================================================
🧠 SUMMARY
-----------------------------------------------------
✅ forEach()
→ Used for looping
→ Returns undefined

✅ filter()
→ Returns filtered array
→ Used for conditions

✅ return keyword
→ Required when using {}

✅ Array of Objects
→ Commonly filtered using conditions

OUTPUT:
[5,6,7,8,9,10]

Filtered History Books:
Book Three
=================================================== */













