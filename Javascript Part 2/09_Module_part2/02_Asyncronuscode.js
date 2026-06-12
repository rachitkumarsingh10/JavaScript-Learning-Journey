// ====================================================
// 🌟 JAVASCRIPT EXECUTION MODEL
// ====================================================


// ====================================================
// 1️⃣ JAVASCRIPT IS SYNCHRONOUS
// ====================================================

// JavaScript executes code line by line

console.log("1")
console.log("2")
console.log("3")

// ✅ Output:
// 1
// 2
// 3

// 🔴 JavaScript waits for the current line to finish
// before moving to the next line.


// ====================================================
// 2️⃣ JAVASCRIPT IS SINGLE THREADED
// ====================================================

// JavaScript has only ONE Call Stack

console.log("Task 1")
console.log("Task 2")
console.log("Task 3")

// ✅ Output:
// Task 1
// Task 2
// Task 3

// 🔴 Only one operation executes at a time.
// 🔴 Multiple lines cannot execute simultaneously.


// ====================================================
// 3️⃣ EXECUTION CONTEXT
// ====================================================

// JavaScript creates an Execution Context
// before running code.

// It contains:

// 1. Memory Phase
//    → Variables & Functions stored

// 2. Execution Phase
//    → Code executes line by line


let name = "Hitesh"

function greet() {
    console.log("Hello")
}

greet()

// ✅ Output:
// Hello


// ====================================================
// 4️⃣ EXECUTE ONE LINE AT A TIME
// ====================================================

console.log("1")

console.log("2")

console.log("3")

// ✅ Output:
// 1
// 2
// 3

// 🔴 Every operation waits for the previous
// operation to complete.


// ====================================================
// 5️⃣ CALL STACK
// ====================================================

function one() {
    two()
}

function two() {
    three()
}

function three() {
    console.log("Done")
}

one()

// ✅ Output:
// Done

// Stack Flow:
//
// three()
// two()
// one()
// Global()

// 🔴 Functions are pushed into the stack.
// 🔴 After execution they are popped out.


// ====================================================
// 6️⃣ MEMORY HEAP
// ====================================================

// Memory Heap stores objects and reference data.

const user = {
    name: "Rahul",
    age: 20
}

// 🔴 Object stored in Memory Heap
// 🔴 Reference stored in variable user


// ====================================================
// 7️⃣ BLOCKING CODE
// ====================================================

// Code that blocks execution of next lines

// Example:

// Read File Sync

console.log("Start")

// readFileSync("file.txt")

console.log("End")

// 🔴 JavaScript waits until file reading completes.
// 🔴 Flow gets blocked.


// ====================================================
// 8️⃣ NON-BLOCKING CODE
// ====================================================

// Code does not stop execution flow

console.log("Start")

setTimeout(() => {
    console.log("Async Task")
}, 2000)

console.log("End")

// ✅ Output:
// Start
// End
// Async Task

// 🔴 JavaScript continues execution.
// 🔴 Async task runs later.


// ====================================================
// 9️⃣ BLOCKING vs NON-BLOCKING
// ====================================================

// Blocking
// --------
// readFileSync()
// Heavy Calculations
// Infinite Loops

// Non-Blocking
// ------------
// setTimeout()
// fetch()
// readFile()
// Promises

// 🔴 Preferred in modern applications
// because UI remains responsive.

// ====================================================
// 🔟 JAVASCRIPT ENGINE
// ====================================================

// JavaScript code cannot run directly.
// It needs a JavaScript Engine.

// Popular Engines:

// V8 Engine      → Chrome, Node.js
// SpiderMonkey   → Firefox
// JavaScriptCore → Safari

// JavaScript Engine Components:
//
// 1. Call Stack
// 2. Memory Heap

// ----------------------------------------------------
// Memory Heap
// ----------------------------------------------------

// Stores variables, objects, arrays, functions etc.

const user = {
    name: "Rahul"
}

// 🔴 Object stored inside Memory Heap


// ----------------------------------------------------
// Call Stack
// ----------------------------------------------------

function one() {
    console.log("One")
}

one()

// Stack Flow:
//
// one()
// Global()

// 🔴 Executes code one frame at a time.


// ====================================================
// 1️⃣1️⃣ WEB APIs
// ====================================================

// Web APIs are NOT part of JavaScript.

// They are provided by Browser.

// Examples:
//
// setTimeout()
// setInterval()
// fetch()
// DOM APIs
// localStorage()
// geolocation()

console.log("Start")

setTimeout(() => {
    console.log("Executed")
}, 2000)

console.log("End")

// ✅ Output:
// Start
// End
// Executed

// 🔴 setTimeout is handled by Web API.
// 🔴 JavaScript sends timer work to Browser.
// 🔴 Browser returns callback after timer ends.


// ====================================================
// 🌐 HOW WEB APIs WORK
// ====================================================

console.log("Start")

setTimeout(() => {
    console.log("Timer Done")
}, 2000)

console.log("End")

// Flow:
//
// 1. Start → Call Stack
// 2. setTimeout → Web API
// 3. End → Call Stack
// 4. Timer completes
// 5. Callback → Task Queue
// 6. Event Loop checks Stack
// 7. Callback → Call Stack
// 8. Execute callback

// ✅ Output:
// Start
// End
// Timer Done


// ====================================================
// 1️⃣2️⃣ TASK QUEUE (CALLBACK QUEUE)
// ====================================================

console.log("Start")

setTimeout(() => {
    console.log("Task Queue")
}, 0)

console.log("End")

// ✅ Output:
// Start
// End
// Task Queue

// 🔴 setTimeout callback goes to Task Queue.
// 🔴 Event Loop moves it to Call Stack
//    when stack becomes empty.


// ====================================================
// 1️⃣3️⃣ PROMISE QUEUE (MICROTASK QUEUE)
// ====================================================

console.log("Start")

Promise.resolve().then(() => {
    console.log("Promise")
})

console.log("End")

// ✅ Output:
// Start
// End
// Promise

// 🔴 Promise callbacks go into
// Microtask Queue (Promise Queue).


// ====================================================
// 1️⃣4️⃣ EVENT LOOP
// ====================================================

// Event Loop continuously checks:
//
// 1. Is Call Stack empty ?
// 2. If YES → Execute Microtasks
// 3. Then Execute Task Queue

// 🔴 Event Loop is the traffic manager
// between Queues and Call Stack.


// ====================================================
// 1️⃣5️⃣ PRIORITY OF QUEUES
// ====================================================

console.log("Start")

setTimeout(() => {
    console.log("Timeout")
}, 0)

Promise.resolve().then(() => {
    console.log("Promise")
})

console.log("End")

// ✅ Output:
// Start
// End
// Promise
// Timeout

// 🔴 Promise Queue executes FIRST.
// 🔴 Task Queue executes AFTER.


// ====================================================
// 🎯 COMPLETE EXECUTION ORDER
// ====================================================

// Highest Priority
//
// 1. Call Stack
// 2. Promise Queue (Microtask Queue)
// 3. Task Queue (Callback Queue)


// Visual Representation:
//
// ┌───────────────┐
// │ Call Stack    │
// └──────┬────────┘
//        ▲
//        │
// ┌──────┴────────┐
// │ Event Loop    │
// └──────┬────────┘
//        ▲
//        │
//
// ┌───────────────┐
// │ Promise Queue │
// └───────────────┘
//
// ┌───────────────┐
// │ Task Queue    │
// └───────────────┘
//
// ┌───────────────┐
// │ Web APIs      │
// └───────────────┘


// ====================================================
// ⚠ IMPORTANT INTERVIEW POINTS
// ====================================================


// ✅ JavaScript is Synchronous by default
// ✅ JavaScript is Single Threaded
// ✅ Executes one line at a time
// ✅ Uses Call Stack for execution
// ✅ Objects are stored in Memory Heap
// ✅ Blocking code stops execution
// ✅ Non-Blocking code allows continuation
// ✅ Promise Queue has higher priority
// ✅ Event Loop manages async operations
// ✅ Microtask Queue > Task Queue


// ✅ JavaScript Engine = Call Stack + Memory Heap
// ✅ V8 is used in Chrome & Node.js
// ✅ Web APIs are provided by Browser
// ✅ setTimeout is NOT part of JavaScript
// ✅ fetch() is handled by Web APIs
// ✅ Event Loop manages async execution
// ✅ Promise Queue = Microtask Queue
// ✅ Microtask Queue has higher priority
// ✅ Task Queue = Callback Queue
// ✅ Call Stack must be empty before queues execute
// ✅ Promise > setTimeout in execution priority
// ====================================================