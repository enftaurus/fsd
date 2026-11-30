# Set 14

## Question 1 - Palindrome Check

**Run:** `node question-1/script.js` or open `question-1/index.html`.

**Theory**
- A palindrome reads the same forwards and backwards: `madam`, `level`, `121`.
- Steps: convert to lowercase, remove spaces/symbols with `replace(/[^a-z0-9]/g, '')`,
  reverse using `split('').reverse().join('')`, and compare with the original.
- Another way: compare characters from both ends with two pointers.

## Question 2 - Profile Card with Hover Animations

**Run:** open `question-2/index.html` in a browser.

**Theory**
- Circular image: `border-radius: 50%` on a square image.
- Card lifts on hover: `transform: translateY(-8px)` and a bigger `box-shadow`.
- Image rotates on hover: `transform: rotate(360deg)` with `transition`.
- Social links change color on hover: background and text color swap.
- `transition` sets which property animates and how long it takes.

## Viva Questions and Answers

**1. What is a palindrome? Give examples.**
A word, number or sentence that reads the same backwards: madam, level, racecar, 121.

**2. Explain `split('').reverse().join('')`.**
`split('')` turns the string into an array of characters, `reverse()` reverses the array, `join('')` joins it back into a string.

**3. Why convert to lowercase first?**
So that 'Madam' is treated as palindrome - 'M' and 'm' are different characters otherwise.

**4. What does `replace` with a regex do here?**
`replace(/[^a-z0-9]/g, '')` removes everything that is not a letter or digit (spaces, commas), so sentences can also be checked.

**5. How do you make an image circular?**
Equal width and height plus `border-radius: 50%`.

**6. What is `transform`? Name some transform functions.**
Changes the shape/position of an element without affecting layout: translate(), rotate(), scale(), skew().

**7. Difference between `transition` and `animation` (`@keyframes`).**
Transition runs between two states when something changes (like hover). Animation with @keyframes can have many steps, run automatically and repeat.

**8. What is a pseudo class? Give examples.**
A keyword added to a selector to style a special state: `:hover`, `:focus`, `:active`, `:checked`, `:nth-child()`, `:first-child`.
