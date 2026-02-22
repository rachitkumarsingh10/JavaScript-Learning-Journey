// ====================================================
// 🌟 DOM TRAVERSING (Parent, Children, Siblings)
// ====================================================
// Traversing = Moving through DOM tree
// We can move:
// ✔ Downward  → children
// ✔ Upward    → parent
// ✔ Sideways  → siblings
// ====================================================



// ====================================================
// 1️⃣ SELECT PARENT ELEMENT
// ====================================================

const parent = document.querySelector('.parent')

console.log(parent)
// Returns entire <div class="parent">...</div>



// ====================================================
// 2️⃣ ACCESSING CHILDREN
// ====================================================

console.log(parent.children)
// Returns HTMLCollection of child elements

console.log(parent.children[1].innerHTML)
// Output: Tuesday



// ====================================================
// 3️⃣ LOOP THROUGH CHILDREN
// ====================================================

for (let i = 0; i < parent.children.length; i++) {
    console.log(parent.children[i].innerHTML)
}

// ✅ Output:
// Monday
// Tuesday
// Wednesday
// Thursday



// ====================================================
// 4️⃣ MODIFY CHILD ELEMENT
// ====================================================

parent.children[1].style.color = "orange"
// Changes Tuesday text color



// ====================================================
// 5️⃣ FIRST & LAST CHILD
// ====================================================

console.log(parent.firstElementChild)
// <div class="day">Monday</div>

console.log(parent.lastElementChild)
// <div class="day">Thursday</div>



// ====================================================
// 6️⃣ SELECT CHILD DIRECTLY
// ====================================================

const dayOne = document.querySelector('.day')

console.log(dayOne)
// First element with class "day" → Monday



// ====================================================
// 7️⃣ GOING TO PARENT
// ====================================================

console.log(dayOne.parentElement)
// Returns <div class="parent">...</div>



// ====================================================
// 8️⃣ NEXT SIBLING
// ====================================================

console.log(dayOne.nextElementSibling)
// <div class="day">Tuesday</div>



// ====================================================
// 9️⃣ childNodes (IMPORTANT)
// ====================================================

console.log("NODES:", parent.childNodes)

// ⚠ childNodes includes:
// ✔ element nodes
// ✔ text nodes (spaces / line breaks)
// ✔ comment nodes

// children → only element nodes
// childNodes → everything



// ====================================================
// 🧠 IMPORTANT DIFFERENCE
// ====================================================
// children → HTMLCollection (elements only)
// childNodes → NodeList (includes text nodes)
// firstElementChild → skips text nodes
// parentElement → move upward
// nextElementSibling → move sideways
// ====================================================