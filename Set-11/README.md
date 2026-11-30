# Set 11

## Question 1 - Counter App (DOM)

**Run:** open `question-1/index.html` in a browser.

**Theory**
- `document.getElementById()` gets the element.
- `addEventListener('click', fn)` runs a function when the button is clicked.
- `count++` / `count--` change the value, then `innerText` updates the page (DOM).
- Color changes: green for positive, red for negative.

## Question 2 - React E-Commerce SPA

Same as Set 1 Question 2. See [Set-1/README.md](../Set-1/README.md) for full theory.

**Run:**
```
cd question-2
npm install
npm run dev
```
Open http://localhost:5173

**Short theory**
- Header is a JSX template in `App.jsx`.
- Product image uses JSX attributes `src={image} alt={name}`.
- Discount price is a JSX expression `{price - (price * discount) / 100}`.
- Greeting uses a template literal `` `Hello, ${username}!` `` in `Navbar`.
- Navbar = functional, ProductList = class, ProductItem = stateless.

## Viva Questions
1. What is the DOM?
2. Difference between `innerText` and `innerHTML`.
3. What is `addEventListener`? Difference from `onclick`?
4. What is an event? Name some events.
5. What is JSX? What are JSX expressions?
6. Functional vs class components.
7. What is a stateless component?
8. What is a template literal?
