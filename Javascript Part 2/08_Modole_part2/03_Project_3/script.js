// ====================================================
// 🌟 PROJECT — DIGITAL CLOCK
// ====================================================
// Display current time
// Update every 1 second automatically
// ====================================================



// ====================================================
// 1️⃣ SELECT CLOCK ELEMENT
// ====================================================

const clock = document.getElementById('clock')

// ✔ Select element using ID

// const clock = document.querySelector('#clock') 

// ✔ Both can be used
// getElementById() → older, slightly faster
// querySelector() → modern, flexible (uses CSS selector)



// ====================================================
// 2️⃣ NORMAL DATE OBJECT (RUNS ONLY ONCE)
// ====================================================

// want to run every time 
// let date = new Date()
// console.log(date.toLocaleString());

// ❌ If we use this normally,
// It will run only once when page loads.
// Time will NOT update automatically.



// ====================================================
// 3️⃣ setInterval() — RUN CODE REPEATEDLY
// ====================================================

setInterval(function(){

    let date = new Date()

    // new Date() → gets current date & time
    // Every time this runs, it gets fresh time

    clock.innerHTML = date.toLocaleString()

    // toLocaleString() → converts date into readable format
    // Example:
    // 24/2/2026, 10:45:23 PM

}, 1000) 

// 1000 milliseconds = 1 second
// So this function runs every 1 second