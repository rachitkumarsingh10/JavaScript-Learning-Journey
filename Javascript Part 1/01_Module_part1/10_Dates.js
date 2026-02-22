/* ===================================================
📘 TOPIC: JAVASCRIPT DATE OBJECT
=================================================== */

/*
JavaScript Date object is used to work with dates and times.
It provides methods to create, format, and manipulate dates.
*/


// ====================================================
// 1️⃣ CURRENT DATE AND TIME
// ====================================================
let myDate = new Date();  // Creates current date & time
console.log(myDate.toString());       // Full date & time string
console.log(myDate.toDateString());   // Date only
console.log(myDate.toLocaleString()); // Localized date & time
console.log(typeof myDate);           // "object"


// ====================================================
// 2️⃣ CREATE SPECIFIC DATE
// ====================================================

// Using year, month (0-11), day
let myCurrentDate = new Date(2025, 0, 23); 
console.log(myCurrentDate.toDateString()); // Thu Jan 23 2025

// Using string format
let myCurrentDate2 = new Date("2023-01-14");
console.log(myCurrentDate2.toLocaleDateString()); // 14/1/2023 (format may vary)


// ====================================================
// 3️⃣ TIMESTAMP
// ====================================================
let mytimestamp = Date.now(); // Returns milliseconds since Jan 1, 1970
console.log(mytimestamp);

/* 🔹 Note: Date.now() does NOT require 'new' keyword because
   it is a static method of Date class that directly returns
   the timestamp in milliseconds.
*/


// ====================================================
// 4️⃣ GET DATE COMPONENTS
// ====================================================
let newDate = new Date();
console.log(newDate);          // Full date & time
console.log(newDate.getMonth()); // Month (0-11)
console.log(newDate.getDay());   // Day of week (0-Sunday to 6-Saturday)


// ====================================================
// 5️⃣ FORMAT DATE (Locale options)
// ====================================================
console.log(
  newDate.toLocaleString('default', {
    weekday: "long",     // Full weekday name
    timeZone: "IST"      // Time zone
  })
); 
// Output example: "Sunday"


/* ===================================================
🧠 SUMMARY:
===================================================
- new Date()               → current date & time
- new Date(year,month,day) → specific date
- new Date("YYYY-MM-DD")   → date from string
- Date.now()               → timestamp in milliseconds (no 'new')
- toString()               → full date string
- toDateString()           → date only
- toLocaleString()         → localized date & time
- getMonth()               → month (0-11)
- getDay()                 → day of week (0-6)
- Formatting with options → toLocaleString('default',{ weekday: "long" })
=================================================== */


