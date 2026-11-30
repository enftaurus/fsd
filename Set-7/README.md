# Set 7

## Question 1 - Dropdown Navigation Bar (HTML & CSS only)

**Run:** open `question-1/index.html` in a browser.

**Theory**
- Menu is a nested list: each main `<li>` can have an inner `<ul class="dropdown">`.
- The dropdown is hidden with `display: none`.
- `.menu li:hover .dropdown { display: block }` shows it when the mouse is over the parent item. No JavaScript needed.
- Parent `li` has `position: relative`, dropdown has `position: absolute; top: 100%` so it appears just below the parent.
- `display: flex` on the main menu puts items in one row.

## Question 2 - Student Object (JavaScript)

**Run:** `node question-2/script.js` or open `question-2/index.html`.

**Theory**
- An object stores data as key-value pairs: `{ name: 'Rahul', age: 20 }`.
- Access properties with dot notation `student.name` or bracket notation `student['name']`.
- Objects can be nested (`marks` is an object inside `student`).
- A function inside an object is a **method**. `this` inside the method refers to the object.
- `for...in` loops over the keys of an object.

## Viva Questions
1. How does a dropdown work without JavaScript?
2. Difference between `position: relative` and `absolute`.
3. Difference between `display: none` and `visibility: hidden`.
4. What is an object in JavaScript?
5. Dot notation vs bracket notation.
6. What is a method? What does `this` mean inside it?
7. Difference between `for...in` and `for...of`.
8. How do you add or delete a property from an object?
