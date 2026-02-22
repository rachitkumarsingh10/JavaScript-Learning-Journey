// ====================================================
// 1️⃣ SWITCH STATEMENT IN JAVASCRIPT
// ====================================================
// 🔹 The switch statement is used to perform different actions 
// based on different conditions (similar to multiple if-else).
// ====================================================


// ====================================================
// 🔸 Syntax Template
// ====================================================
// switch (key) {
//     case value:
//         // Code to execute if key matches value
//         break; // Stops further case checks
//
//     default:
//         // Executes if no case matches
//         break;
// }


// ====================================================
// 🔹 Example: Switch on Month Name
// ====================================================

const month = "march"; // You can change this to test different cases

switch (month) {
    case "jan":
        console.log("January");
        break;

    case "feb":
        console.log("February");
        break;

    case "march":
        console.log("March");
        break;

    case "april":
        console.log("April");
        break;

    default:
        console.log("Default case matched — month not found");
        break;
}

// ====================================================
// 🖥️ OUTPUT
// ====================================================
// When month = "march"
// → Output: March
//
// When month = "jan"
// → Output: January
//
// When month = "dec"
// → Output: Default case matched — month not found
// ====================================================


// ====================================================
// 🧠 SUMMARY NOTES
// ====================================================
// 🔸 switch → Cleaner alternative to multiple if-else statements
// 🔸 case → Each value to match against key
// 🔸 break → Prevents execution from falling into the next case
// 🔸 default → Executes when no match is found
// 🔸 switch is strict → It uses === (strict comparison)
// ====================================================