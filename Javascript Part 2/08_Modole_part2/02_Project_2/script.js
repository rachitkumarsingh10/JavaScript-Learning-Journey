// ====================================================
// 🌟 PROJECT — BMI CALCULATOR (FORM SUBMIT VERSION)
// ====================================================
// User enters Height (CM) and Weight (KG)
// On submit → Validate → Calculate BMI → Show Result
// ====================================================



// ====================================================
// 1️⃣ SELECT FORM
// ====================================================

const form = document.querySelector('form')

// We select the form to listen for submit event



// ====================================================
// ⚠ DOUBT CASE
// ====================================================

// this usecase will give you empty value 
// const height =  parseInt(document.querySelector('#height').value) 

// ✔ Clarification:
// This will NOT give empty value.
// It works only if executed AFTER user input.
// If you run it outside submit event before user types,
// value will be empty → parseInt("") → NaN.



// ====================================================
// 2️⃣ SUBMIT EVENT
// ====================================================

form.addEventListener('submit', function(e){

    e.preventDefault()
    // Prevent page reload (default form behavior)



// ====================================================
// 3️⃣ GET INPUT VALUES
// ====================================================

    const height = parseInt(document.querySelector('#height').value)   
    const weight = parseInt(document.querySelector('#weight').value) 
    const results = document.querySelector('#results')

    // .value returns STRING
    // parseInt() converts string → number
    // If input is empty → parseInt("") → NaN



// ====================================================
// 4️⃣ VALIDATION
// ====================================================

    // height === "" ❌
    // After parseInt(), height is NUMBER or NaN.
    // So checking height === "" is unnecessary.

    if(isNaN(height) || height <= 0){  

        results.innerHTML = `Please Give a Valid Height ${height}`

    }

    // ⚠ You wrote wrong message earlier (Height instead of Weight)
    else if(isNaN(weight) || weight <= 0){  

        results.innerHTML = `Please Give a Valid Weight ${weight}`

    } 



// ====================================================
// 5️⃣ BMI FORMULA
// ====================================================

    else{

        const bmi = (weight / ((height * height) / 10000)).toFixed(2)

        // Formula:
        // BMI = weight / (height in meters)^2
        // height in meters = height / 100
        // (height * height) / 10000 = conversion shortcut

        // toFixed(2) → keeps 2 decimal places



// ====================================================
// 6️⃣ DISPLAY RESULT
// ====================================================

        results.innerHTML = `<span>${bmi}</span>`  

        // ❓ Why used span tag?
        // ✔ Wraps BMI value inside HTML element
        // ✔ Allows styling via CSS
        // ✔ Professional structure
        // ✔ Makes future animation easier

        // Example:
        // #results span {
        //     color: yellow;
        //     font-weight: bold;
        // }

    }

})