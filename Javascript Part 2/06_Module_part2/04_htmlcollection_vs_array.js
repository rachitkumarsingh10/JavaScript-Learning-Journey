// ====================================================
// 🌟 HTMLCollection vs NodeList vs Array
// ====================================================


// ====================================================
// 1️⃣ getElementsByClassName()
// ====================================================

document.getElementsByClassName('listIteam')
// Returns HTMLCollection


// ❌ HTMLCollection does NOT support forEach
const tempClassList = document.getElementsByClassName('listIteam')

tempClassList.forEach(function(li) {
    console.log(li)
})
// ❌ TypeError: forEach is not a function


// ====================================================
// 2️⃣ CONVERT TO ARRAY
// ====================================================

const myConvertedArray = Array.from(tempClassList)

myConvertedArray.forEach(function(li) {
    li.style.color = "orange"
})


// ====================================================
// 🧠 IMPORTANT DIFFERENCE
// ====================================================
// HTMLCollection → Live collection
// NodeList → Static collection
// Array → Full JS array methods available
// ====================================================