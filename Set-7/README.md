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

## Viva Questions and Answers

**1. How does a dropdown work without JavaScript?**
The inner list is hidden with `display: none`. The CSS rule `li:hover .dropdown { display: block }` shows it when the mouse is over the parent item.

**2. Difference between `position: relative` and `absolute`.**
`relative` moves the element from its normal place and makes it the reference for absolute children. `absolute` removes the element from normal flow and places it relative to the nearest positioned parent.

**3. Difference between `display: none` and `visibility: hidden`.**
`display: none` removes the element and its space from the page. `visibility: hidden` hides it but its space stays.

**4. What is an object in JavaScript?**
A collection of key-value pairs that stores related data and functions: `{ name: 'Rahul', age: 20 }`.

**5. Dot notation vs bracket notation.**
Dot: `student.name`. Bracket: `student['name']`. Bracket is needed when the key is in a variable or has spaces (`student[subject]`).

**6. What is a method? What does `this` mean inside it?**
A function stored as an object property. Inside it, `this` refers to the object that calls it, so `this.marks` reads the object's marks.

**7. Difference between `for...in` and `for...of`.**
`for...in` loops over keys of an object. `for...of` loops over values of an iterable like an array or string.

**8. How do you add or delete a property from an object?**
Add: `student.city = 'Hyderabad'`. Delete: `delete student.age`.
