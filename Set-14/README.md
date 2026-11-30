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

## Viva Questions
1. What is a palindrome? Give examples.
2. Explain `split('').reverse().join('')`.
3. Why convert to lowercase first?
4. What does `replace` with a regex do here?
5. How do you make an image circular?
6. What is `transform`? Name some transform functions.
7. Difference between `transition` and `animation` (`@keyframes`).
8. What is a pseudo class? Give examples.
