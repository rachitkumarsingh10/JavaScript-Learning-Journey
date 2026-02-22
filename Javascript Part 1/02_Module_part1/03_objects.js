// 1️⃣ Singleton 
//    - Internal: No singleton
//    - Constructor: Singleton
//    -> Object.create()

// 2️⃣ Object Literal

const mySymbol = Symbol("key1");  // Symbol use 

const JsUser = {
    name: "Rachit",
    "full name": "Rachit Kumar Singh",
    [mySymbol]: "myKey1",
    age: 21,
    location: "Uttar Pradesh",
    email: "jsobjectdemo@email.com",
    isLoggedIn: false,
    lasrLoginDays: ["Monday", "Wednesday"]
};

// 3️⃣ Access Values
console.log(JsUser);
/*
{
  name: 'Rachit',
  'full name': 'Rachit Kumar Singh',
  age: 21,
  location: 'Uttar Pradesh',
  email: 'jsobjectdemo@email.com',
  isLoggedIn: false,
  lasrLoginDays: [ 'Monday', 'Wednesday' ],
  [Symbol(key1)]: 'myKey1'
}
*/

console.log(JsUser.name);
// Output: Rachit

console.log(JsUser["full name"]); 
// Output: Rachit Kumar Singh  (cannot done by dot operation)

console.log(JsUser[mySymbol]);
// Output: myKey1

// 4️⃣ Modify
JsUser.email = "modify@email.com";
console.log(JsUser.email);
// Output: modify@email.com

// 5️⃣ Add Methods
JsUser.greeting = function() {
    console.log("Hello Js User");
};

console.log(JsUser.greeting);
// Output: [Function: greeting]

JsUser.greeting();
// Output: Hello Js User

JsUser.greeting2 = function() {
    console.log(`hello Js user ${this.name} , How are you`);
};

JsUser.greeting2();
// Output: hello Js user Rachit , How are you

// 6️⃣ Freeze Object
Object.freeze(JsUser);
JsUser.name = "Modify"; // ❌ no effect

console.log(JsUser);
/*
{
  name: 'Rachit',
  'full name': 'Rachit Kumar Singh',
  [Symbol(key1)]: 'myKey1',
  age: 21,
  location: 'Uttar Pradesh',
  email: 'modify@email.com',
  isLoggedIn: false,
  lasrLoginDays: [ 'Monday', 'Wednesday' ],
  greeting: [Function (anonymous)],
  greeting2: [Function (anonymous)]
}
*/







