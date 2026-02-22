// ------------------ Object Creation Methods ------------------

// Method 1: Using "new Object()"
const tinderUser0 = new Object()  // Creates an empty object
console.log(tinderUser0)
// Output: {}

// Method 2: Using object literal {}
const tinderUser = {}
tinderUser.id = "123abc"
tinderUser.name = "Sammy"
tinderUser.isLoggedIn = false

console.log(tinderUser)
// Output: { id: '123abc', name: 'Sammy', isLoggedIn: false }


// ------------------ Nested Objects ------------------
const regularUser = {
    email: "some@gmail.com",
    fullName: {
        userFullName: {
            firstName: "Rachit",
            lastName: "Kumar Singh"
        }
    }
}

// Accessing nested object properties
console.log(regularUser.fullName.userFullName.firstName)
// Output: Rachit

// Using Optional Chaining (?.)
// It safely accesses a property that might not exist
console.log(regularUser.fullName?.userFullName.firstName)
// Output: Rachit


// ------------------ Merging Multiple Objects ------------------
const obj1 = {1: "a", 2: "b"}
const obj2 = {3: "a", 4: "b"}

// ❌ const obj3 = (obj1, obj2) → This is wrong syntax
// ✅ Correct ways:

// Creates a nested structure where obj1 and obj2 become properties inside obj3
const obj3 = { obj1, obj2 }  // Creates nested structure {obj1: {...}, obj2: {...}}
/* Output:
{
  obj1: { '1': 'a', '2': 'b' }, obj2: { '3': 'a', '4': 'b' }
}
*/



const obj4 = Object.assign({}, obj1, obj2)  // Merges both into a new object
console.log(obj4)
// Output: { '1': 'a', '2': 'b', '3': 'a', '4': 'b' }

const obj5 = { ...obj1, ...obj2 }           // Spread operator does the same
console.log(obj5)
// Output: { '1': 'a', '2': 'b', '3': 'a', '4': 'b' }


// ------------------ Array of Objects ------------------
const users = [
    { id: 1, email: "first@gmail" },
    { id: 2, email: "second@gmail" },
    { id: 3, email: "third@gmail" }
]

console.log(users)
// Output: [
//   { id: 1, email: 'first@gmail' },
//   { id: 2, email: 'second@gmail' },
//   { id: 3, email: 'third@gmail' }
// ]

console.log(users[1].email)
// Output: second@gmail


// ------------------ Object Utility Methods ------------------
const tinderUser1 = {}
tinderUser1.id = "123abc"
tinderUser1.name = "Sammy"
tinderUser1.isLoggedIn = false

console.log(tinderUser1)
// Output: { id: '123abc', name: 'Sammy', isLoggedIn: false }

// Object.keys() → returns all keys of the object
console.log(Object.keys(tinderUser1))
// Output: [ 'id', 'name', 'isLoggedIn' ]

// Object.values() → returns all values of the object
console.log(Object.values(tinderUser1))
// Output: [ '123abc', 'Sammy', false ]

// Object.entries() → returns key-value pairs as arrays
console.log(Object.entries(tinderUser1))
// Output: [ ['id','123abc'], ['name','Sammy'], ['isLoggedIn',false] ]

// hasOwnProperty() → checks if a property exists in the object
console.log(tinderUser1.hasOwnProperty('isLoggedIn'))
// Output: true










