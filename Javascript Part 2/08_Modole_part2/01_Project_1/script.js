// ====================================================
// 🌟 PROJECT — BACKGROUND COLOR SWITCHER
// ====================================================
// Clicking colored boxes changes page background color
// ====================================================



// ====================================================
// 1️⃣ SELECTING ALL BUTTONS
// ====================================================

const buttons = document.querySelectorAll('.button')  
// Why '.button' in single quotes?
// Because querySelectorAll() expects a CSS selector as STRING
// .button → class selector
// Must be written inside quotes (' ' or " ")

// ✔ Both work:
document.querySelectorAll('.button')
document.querySelectorAll(".button")

console.log(buttons)

// ⚠ Returns NodeList (can use forEach)



// ====================================================
// 2️⃣ SELECTING BODY ELEMENT
// ====================================================

const body = document.querySelector("body")

// Why "body" in quotes?
// Because we pass the tag name as a STRING
// It works like CSS selector → body, .class, #id

// ✔ Both work:
document.querySelector("body")
document.querySelector('body')



// ====================================================
// 3️⃣ LOOPING THROUGH ALL BUTTONS
// ====================================================

buttons.forEach(function(button){
   console.log(button)

   // Add click event to each button
   button.addEventListener('click', function(e){

        console.log(e)
        // e = Event object
        // Contains all information about the event

        console.log(e.target)
        // e.target = The exact element that was clicked



// ====================================================
// 4️⃣ CHECKING WHICH BUTTON WAS CLICKED
// ====================================================

     if(e.target.id === 'grey'){
        body.style.backgroundColor = e.target.id
     }

     if(e.target.id === 'white'){
        body.style.backgroundColor = e.target.id
     }

     if(e.target.id === 'blue'){
        body.style.backgroundColor = e.target.id
     }

     if(e.target.id === 'yellow'){
        body.style.backgroundColor = e.target.id
     }

     if(e.target.id === 'purple'){
        body.style.backgroundColor = e.target.id
     }

   })
})



// ====================================================
// 🧠 IMPORTANT CONCEPTS
// ====================================================

// ✔ id="grey"
// grey is BOTH:
//   1. HTML id
//   2. Valid CSS color name

// e.target.id returns "grey"
// So backgroundColor = "grey"

// That’s why it works 🎯



// ====================================================
// ❓ WHY SINGLE QUOTES '' ?
// ====================================================

// JavaScript strings can use:
// ''   (single quotes)
// ""   (double quotes)
// ``   (template literals)

// All are valid

// Examples:
'hello'
"hello"
`hello`

// ✔ There is NO functional difference between '' and ""
// ✔ Just maintain consistency



// ====================================================
// 🚀 BETTER OPTIMIZED VERSION (NO MULTIPLE IF)
// ====================================================

buttons.forEach(function(button){

   button.addEventListener('click', function(e){

        // Directly set background color
        body.style.backgroundColor = e.target.id

   })

})

// Because id already matches color name
// No need for multiple if conditions



// ====================================================
// 🎯 FLOW OF EXECUTION
// ====================================================

// 1. Select all buttons
// 2. Loop through each button
// 3. Add click event listener
// 4. Detect which button was clicked
// 5. Change body background color



// ====================================================
// 🧠 METHODS USED
// ====================================================

// querySelectorAll()
// querySelector()
// forEach()
// addEventListener()
// e.target
// style.backgroundColor
// ====================================================
