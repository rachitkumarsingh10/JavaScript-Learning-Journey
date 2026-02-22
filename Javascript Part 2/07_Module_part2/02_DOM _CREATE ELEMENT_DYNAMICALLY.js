// ====================================================
// 🌟 DOM — CREATE ELEMENT DYNAMICALLY
// ====================================================
// We can create HTML elements using JavaScript
// and attach them to the page dynamically.
// ====================================================



// ====================================================
// 1️⃣ CREATE ELEMENT
// ====================================================

const div = document.createElement('div')
console.log(div)
// Creates: <div></div>
// (Not visible yet because not added to DOM)



// ====================================================
// 2️⃣ ADD CLASS & ID
// ====================================================

div.className = "main"

// ⚠ Your ID line has a mistake:
div.id = Math.round(Math.random() * 10 + 1)
// Generates random ID between 1–10



// ====================================================
// 3️⃣ SET ATTRIBUTE
// ====================================================

div.setAttribute("title", "generate title")
// Adds title attribute



// ====================================================
// 4️⃣ ADD STYLES
// ====================================================

div.style.backgroundColor = "green"
div.style.padding = "12px"



// ====================================================
// 5️⃣ ADD TEXT (2 METHODS)
// ====================================================

// ❌ Method 1 (simple but less efficient)
// div.innerText = "Chai aur Code"

// ✅ Method 2 (Recommended — better performance)
const addText = document.createTextNode("Chai aur Code")
div.appendChild(addText)



// ====================================================
// 6️⃣ APPEND TO BODY
// ====================================================

document.body.appendChild(div)
// Now div becomes visible on page



// ====================================================
// 🧠 WHY createTextNode IS BETTER?
// ====================================================
// innerText → Rewrites entire element
// createTextNode → Adds text node directly
// Better for performance in large apps
// ====================================================