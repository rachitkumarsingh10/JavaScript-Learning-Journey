let myName ="Hitesh     "

console.log(myName.trim().length)


String.prototype.truelength=function(){
     console.log(`${this}`)
    console.log(`True length is :${this.trim().length}`);
}


"raman".truelength()
myName.truelength()

// let myHeroes=["thor","spiderman"]

// let heroPower={
//     thor:"hammer",
//     spiderman:"sling",


//     getSpiderPower: function(){
//         console.log(`spiderman power is ${this.spiderman}`)
//     }
// }

// Object.prototype.hitesh = function(){
//     console.log(`hitesh is present in all objects`);
// }

// Array.prototype.heyHitesh = function(){
//     console.log(`Hitesh says hello`);
// }

// // heroPower.hitesh()
// // myHeros.hitesh()
// // myHeros.heyHitesh()
// // heroPower.heyHitesh()





// // Inheritence


// const user={
//     name:"chai",
//     email:"r0lo@gmail.com"
// }

// const Teacher={
//     makeVideo:true
// }


// const TeachingSupport={
//     isAvailable: false
// }

// const TAsupport={
//     makeAssignment:"JS Assignment",
//     fulltime :true,
//     __proto__:TeachingSupport   // Oudated Apporach
// }

// Teacher.__proto__= User // Oudated Approach 


// // mordern Syntax 

// Object.setPrototypeOf(TeachingSupport, Teacher)






