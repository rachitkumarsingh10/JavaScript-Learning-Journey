// 1st Method

// function winner(){
//     const element = document.getElementById("first")
//     element.textContent +=" Winner Takes it Allll"

// }



// 2nd Method
// const element= document.getElementById("first")
//       element.onclick = function winner(){
//         element.textContent+=" Winner Takes it ALLL"
//       }

    
//       element.onclick = function winner(){
//         element.textContent+=" Losser has to be Fall" // overwride 
//       }


// 3rd Method

const element = document.getElementById("first");

element.addEventListener("mouseout", () => {
    element.style.backgroundColor = "pink";
});

element.addEventListener("click", () => {
    element.textContent += " Winner Takes it ALLLL";
});



















