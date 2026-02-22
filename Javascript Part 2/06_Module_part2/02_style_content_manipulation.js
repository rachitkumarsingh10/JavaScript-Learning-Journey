// ====================================================
// 🌟 DOM — STYLING & CONTENT
// ====================================================

const title = document.getElementById('title')


// ====================================================
// 1️⃣ STYLE CHANGES
// ====================================================

title.style.backgroundColor = 'green'
title.style.padding = "15px"
title.style.borderRadius = "15px"


// ====================================================
// 2️⃣ TEXT CONTENT DIFFERENCE
// ====================================================

title.textContent
// ✅ Includes hidden text
// 'DOM learning on Chai aur Code test text'

title.innerText
// ✅ Only visible text
// 'DOM learning on Chai aur Code'

title.innerHTML
// ✅ Includes HTML tags
// 'DOM learning on Chai aur Code <span ...>test text</span>'


// 🧠 DIFFERENCE SUMMARY
// textContent → All text (hidden included)
// innerText → Only visible text
// innerHTML → Full HTML structure
// ====================================================