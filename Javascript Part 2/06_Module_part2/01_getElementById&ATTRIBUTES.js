// ====================================================
// 🌟 DOM — getElementById & ATTRIBUTES
// ====================================================


// ====================================================
// 1️⃣ SELECT ELEMENT BY ID
// ====================================================

document.getElementById('title')

// ✅ Output:
// <h1 id="title" class="heading">
//   DOM learning on Chai aur Code
// </h1>


// ====================================================
// 2️⃣ ACCESSING PROPERTIES
// ====================================================

document.getElementById('title').id
// ✅ 'title'

document.getElementById('title').class
// ❌ undefined (No property called 'class')

document.getElementById('title').className
// ✅ 'heading'


// ====================================================
// 3️⃣ getAttribute()
// ====================================================

document.getElementById('title').getAttribute
// ✅ Shows function definition

document.getElementById('title').getAttribute('id')
// ✅ 'title'


// ❌ ERROR CASE
//    ❌❌❌ document.getElementById('title')getAttribute() ❌❌❌
// ❌ SyntaxError: Unexpected identifier
// 🔴 Reason: Missing dot (.) before getAttribute


// ====================================================
// 4️⃣ setAttribute()
// ====================================================

document.getElementById('title').setAttribute('class','test')
// Class becomes → "test"

document.getElementById('title').setAttribute('class','test heading')
// Class becomes → "test heading"


// ⚠ IMPORTANT
// setAttribute OVERWRITES existing value
// It does NOT append automatically
// ====================================================
