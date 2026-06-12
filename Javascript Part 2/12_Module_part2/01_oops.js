
// const user ={
//     username:"Rachit",
//     loginCount:8,
//     signed:true,


//     getUserDetails: function(){
//         // console.log("Got the use Details")
//         //       console.log(`Username : ${username}`) wrong 
//         console.log(`Username : ${this.username}`)
//         console.log(this);
        
//     }
// }
// console.log(user.username)
// console.log(user.getUserDetails())


// Constructor Function

// const promise = new Promise()

// const date = new Date()    // new is a constructor function

// function User(username,loginCount,isLoggedIn){
//     this.username= username,
//     this.loginCount= loginCount,
//     this.isLoggedIn=isLoggedIn

//     return this
// }
// const userone = User("hitesh",6,true)
// const usertwo = User("Raman",9,false)
// console.log(userone)


function User(username,loginCount,isLoggedIn){
    this.username= username,
    this.loginCount= loginCount,
    this.isLoggedIn=isLoggedIn

    // return this ,it return bydefault 


    this.greeting = function(){
        console.log(`Welcom to ${this.username}`)
    }
}
const userone =new User("hitesh",6,true)
const usertwo =new User("Raman",9,false)
console.log(userone)
console.log(usertwo.constructor) // reference 

// instanceof


/*
step 1 new -> empty object ceate - instance
 step 2 constructur function call due to new keyword - pack all the argument
 step 3  this keyword ,argument inject into 
 step 4  get in function
*/












