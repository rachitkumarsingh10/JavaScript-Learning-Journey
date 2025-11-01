// ------------------ Object Destructuring ------------------

const course = {
    courseName: "Js in Hindi",
    price: "999",
    courseInstructor: "Rachit"
};

// Accessing a property directly
console.log(course.courseInstructor);
// Output: Rachit


// Using Object Destructuring
// Extracts 'courseInstructor' from 'course' into a variable
const { courseInstructor } = course;

console.log(courseInstructor);
// Output: Rachit


// Destructuring with alias name
// Here, 'courseName' is stored in a new variable called 'name'
const { courseName:name} = course;

console.log(name);
// Output: Js in Hindi

// console.log(courseName); ❌
// This will cause an error because the variable 'courseName' was renamed to 'name'


// ------------------ About API and JSON ------------------

// Earlier data formats: XML
// Modern standard format: JSON (JavaScript Object Notation)

// Example of JSON object format:
/*
{
    "name": "rachit",
    "courseName": "Js in Hindi",
    "price": "free"
}
*/

// Example of JSON array (list of objects):
/*
[
    { "id": 1, "name": "Rachit" },
    { "id": 2, "name": "Sammy" },
    { "id": 3, "name": "Rahul" }
]
*/

// ✅ JSON is widely used in APIs to exchange data between frontend and backend.
// You can use online tools like "jsonformatter.org" to view and format JSON data.




