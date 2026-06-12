/* ===================================================
📘 JAVASCRIPT EVENTS & EVENT PROPAGATION
=================================================== */

/* ===================================================
1️⃣ OLD vs NEW EVENT HANDLING
-----------------------------------------------------
✅ Old approach → Direct onclick property
✅ New approach → addEventListener (recommended)
=================================================== */

// ❌ OLD APPROACH (Not flexible)
document.getElementById('owl').onclick = function () {
    alert("owl clicked");
};

/*
🧩 PROBLEM:
- Can override existing events
- Less control
*/


// ✅ NEW APPROACH (Best Practice)
document.getElementById('owl').addEventListener('click', function () {
    alert("owl clicked again");
}, false); // false = default (event bubbling)

/*
🧩 BENEFITS:
- Can attach multiple events
- More control over propagation
- Industry standard
*/
// old Methods 
// attachEvent()
// jQuery -on 

/* ===================================================
2️⃣ EVENT OBJECT (e)
-----------------------------------------------------
✅ Automatically passed when event occurs
✅ Contains useful information about the event
=================================================== */

document.getElementById('owl').addEventListener('click', function (e) {
    console.log(e);
});

/*
🧠 IMPORTANT EVENT PROPERTIES:
-----------------------------------------------------
e.type              → Type of event (click, mouseover)
e.timeStamp         → Time of event
e.defaultPrevented  → If default action prevented
e.target            → Element that triggered event
e.currentTarget     → Element where listener attached

🎯 INTERVIEW IMPORTANT:
e.clientX / e.clientY → Mouse position in viewport
e.screenX / screenY   → Position relative to screen
e.altKey              → Was Alt pressed?
e.ctrlKey             → Was Ctrl pressed?
e.shiftKey            → Was Shift pressed?
e.keyCode             → Key pressed (keyboard events)
*/


/* ===================================================
3️⃣ EVENT PROPAGATION
-----------------------------------------------------
There are 2 types:
1️⃣ Event Bubbling (Default)
2️⃣ Event Capturing
=================================================== */


/* ---------------------------------------------------
🔵 EVENT CAPTURING (Top → Bottom)
-----------------------------------------------------
Third parameter = true
--------------------------------------------------- */

document.getElementById('images').addEventListener(
    'click',
    function () {
        console.log("Clicked inside the ul");
    },
    true
);

document.getElementById('owl').addEventListener(
    'click',
    function () {
        console.log("Clicked owl");
    },
    true
);

/*
🧩 ORDER:
Parent → Child
(images → owl)
*/


/* ---------------------------------------------------
🟢 EVENT BUBBLING (Bottom → Top) [DEFAULT]
-----------------------------------------------------
Third parameter = false
--------------------------------------------------- */

document.getElementById('images').addEventListener(
    'click',
    function () {
        console.log("Clicked inside the ul");
    },
    false
);

document.getElementById('owl').addEventListener(
    'click',
    function () {
        console.log("Clicked owl");
    },
    false
);

/*
🧩 ORDER:
Child → Parent
(owl → images)
*/


/* ===================================================
4️⃣ STOPPING PROPAGATION
=================================================== */

// ✅ stopPropagation()
// Stops event from moving further (bubble/capture)

document.getElementById('owl').addEventListener(
    'click',
    function (e) {
        console.log("Clicked owl");
        e.stopPropagation();
    },
    false
);


/*
🧩 EFFECT:
- Parent event will NOT execute
*/


// ✅ stopImmediatePropagation()
// Stops other listeners on same element

document.getElementById('owl').addEventListener(
    'click',
    function (e) {
        console.log("Clicked owl");
        e.stopImmediatePropagation();
    },
    false
);


/* ===================================================
5️⃣ PREVENT DEFAULT BEHAVIOR
-----------------------------------------------------
Used to stop default browser behavior.
Example → Prevent link navigation.
=================================================== */

document.getElementById('google').addEventListener(
    'click',
    function (e) {
        e.preventDefault();   // stops link redirect
        e.stopPropagation();  // stops bubbling
        console.log("Google Clicked");
    }
);

/*
🧩 EXAMPLE:
If google is an <a> tag,
it will NOT redirect after clicking.
*/


/* ===================================================
🧠 SUMMARY:
-----------------------------------------------------
onclick                → Old method
addEventListener       → Modern method
Event Object (e)       → Contains event details
Bubbling               → Child → Parent (default)
Capturing              → Parent → Child
stopPropagation()      → Stops event flow
preventDefault()       → Stops browser default action
=================================================== */


//Self Study
// type timestamp defaultPrevented
// target toElement srcElement currentTarget
// clientX, clientY, screenX, screenY
// altkey , ctrlkey keycode












