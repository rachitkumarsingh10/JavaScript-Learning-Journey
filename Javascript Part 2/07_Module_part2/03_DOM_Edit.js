// ====================================================
// 🌟 DOM MANIPULATION — ADD / EDIT / REPLACE / REMOVE
// ====================================================
// We are dynamically modifying <ul class="language">
// ====================================================



// ====================================================
// 1️⃣ ADD ELEMENT (Simple Method)
// ====================================================

function addLanguage(langName) {

    const li = document.createElement('li')

    // ❌ Uses innerHTML (less optimized)
    li.innerHTML = `${langName}`

    document.querySelector('.language').appendChild(li)
}

addLanguage("Python")
addLanguage("C++")


// ⚠ Problem:
// innerHTML re-parses the entire element
// Not optimal for large applications



// ====================================================
// 2️⃣ ADD ELEMENT (Optimized Method)
// ====================================================

function addOptiLanguage(langName) {

    const li = document.createElement('li')

    // ✅ Better performance
    const addText = document.createTextNode(langName)
    li.appendChild(addText)

    document.querySelector('.language').appendChild(li)
}

addOptiLanguage("TypeScript")



// ====================================================
// 3️⃣ EDIT ELEMENT (Replace Specific Item)
// ====================================================

// Select second <li>
const secondLang = document.querySelector("li:nth-child(2)")
console.log(secondLang)

// Create new element
const newli = document.createElement('li')
newli.textContent = "Mojo"

// Replace old element
secondLang.replaceWith(newli)



// ====================================================
// 4️⃣ EDIT USING outerHTML
// ====================================================

// Replace first <li>
const firstLang = document.querySelector("li:first-child")

firstLang.outerHTML = '<li>TypeScript</li>'

// ⚠ outerHTML completely replaces element



// ====================================================
// 5️⃣ REMOVE ELEMENT
// ====================================================

const lastLang = document.querySelector("li:last-child")
lastLang.remove()



// ====================================================
// 🧠 IMPORTANT METHODS USED
// ====================================================
// createElement()
// createTextNode()
// appendChild()
// replaceWith()
// outerHTML
// remove()
// ====================================================
















