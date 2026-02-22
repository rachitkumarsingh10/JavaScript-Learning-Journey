// ====================================================
// 🌟 DOM — querySelector & querySelectorAll
// ====================================================


// ====================================================
// 1️⃣ querySelector (FIRST MATCH ONLY)
// ====================================================

document.querySelector('h1')
document.querySelector('#title')
document.querySelector('.heading')
document.querySelector('input[type="password"]')


// ❌ If not found:
document.querySelector('p:first-child')
// null


// ====================================================
// 2️⃣ Working With UL
// ====================================================

const myul = document.querySelector('ul')

myul.querySelector('li')
// Returns first <li>

const turnGreen = myul.querySelector('li')

turnGreen.style.backgroundColor = "green"
turnGreen.innerText = "five"


// ====================================================
// 3️⃣ querySelectorAll (Returns NodeList)
// ====================================================

const tempLiList = document.querySelectorAll('li')

// NodeList(3) [li, li, li]

// ❌ Cannot apply style directly
tempLiList.style.color = "green"
// TypeError (NodeList is NOT single element)


// ✅ Correct way:
tempLiList[1].style.color = "green"


// ✅ Best way (Loop through)
tempLiList.forEach(function(li) {
    li.style.backgroundColor = "green"
})


// ====================================================
// 🧠 IMPORTANT
// NodeList ≠ Array
// But NodeList supports forEach()
// ====================================================