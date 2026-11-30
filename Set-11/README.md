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

## Viva Questions and Answers

**1. What is the DOM?**
Document Object Model - the browser's tree representation of the HTML page. JavaScript uses it to read and change elements, text and styles.

**2. Difference between `innerText` and `innerHTML`.**
`innerText` gets/sets plain text only. `innerHTML` gets/sets HTML, so tags inside the string are rendered (unsafe with user input).

**3. What is `addEventListener`? Difference from `onclick`?**
`addEventListener('click', fn)` attaches a function to an event. Many listeners can be added for the same event. `onclick = fn` allows only one; assigning again replaces it.

**4. What is an event? Name some events.**
An action that happens in the browser which JS can react to: click, dblclick, keypress, keydown, submit, change, input, mouseover, load.

**5. What is JSX? What are JSX expressions?**
JSX is HTML-like syntax in React. Expressions are JS code inside `{}` in JSX, e.g. `{price - price * discount / 100}`; result is shown on the page.

**6. Functional vs class components.**
Functional: a function returning JSX, uses hooks. Class: extends React.Component, has render(), this.state and lifecycle methods.

**7. What is a stateless component?**
A component without its own state; it only shows the props it receives (ProductItem).

**8. What is a template literal?**
A backtick string with `${}` placeholders: `` `Hello, ${username}!` ``.
