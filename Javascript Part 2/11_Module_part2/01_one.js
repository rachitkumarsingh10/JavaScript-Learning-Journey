
// ====================================================
// 🌟 NOTES — API, JSON, Console & JavaScript Engine
// ====================================================



// ====================================================
// 1️⃣ GITHUB API
// ====================================================

// Example:
// https://api.github.com/users/username

// GitHub provides public REST API.
// We can fetch user data like:
// - name
// - followers
// - following
// - repositories

// API returns data in JSON format.


// ====================================================
// 2️⃣ RANDOM USER API
// ====================================================

// https://randomuser.me/

// This API generates random fake user data.
// Useful for:
// - Testing
// - UI practice
// - Dummy data for projects

// Example data returned:
// - Name
// - Email
// - Profile picture
// - Location



// ====================================================
// 3️⃣ JSON FORMATTER     (ADD DATA)
// ====================================================

// https://jsonformatter.org/

// When API returns JSON,
// it may look messy (one-line string).

// JSON formatter:
// ✔ Beautifies JSON
// ✔ Makes it readable
// ✔ Helps debugging



// ====================================================
// 4️⃣ console.log()
// ====================================================

// console.log() is NOT officially part of ECMAScript core.
// It is provided by the browser (Web API).

// ✔ Used for debugging
// ✔ Prints output in browser DevTools console
// ✔ Helps inspect variables and objects

// So technically:
// console.log() → Browser feature
// Not pure JavaScript language feature



// ====================================================
// 5️⃣ JAVASCRIPT ENGINE (V8)
// ====================================================

// Chrome uses V8 engine.
// V8 is written in C++.

// What V8 does:
// ✔ Reads JavaScript code
// ✔ Converts it into machine code
// ✔ Executes it

// So when you write:
// console.log("Hello")

// Step 1 → JS engine (V8) parses code
// Step 2 → Converts to machine instructions
// Step 3 → Executes it



// ====================================================
// 6️⃣ console 
// ====================================================

// Valid console methods:
// console.log()
// console.error()
// console.warn()
// console.table()
// console.time()
// console.dir()

// console is an object.
// log(), error(), warn() are its methods.



// ====================================================
// 🧠 SUMMARY
// ====================================================

// ✔ API → Server gives data (usually JSON)
// ✔ JSON → Data format (string form)
// ✔ JSON.parse() → Converts to JS object
// ✔ console.log() → Debugging tool (browser feature)
// ✔ V8 → JS engine written in C++
// ✔ console.cc → Not valid
