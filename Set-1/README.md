# Set 1

## Question 1 - Product Card (HTML & CSS)

**Run:** open `question-1/index.html` in a browser.

**Theory**
- The card is a `div` with an image box, product details and a button.
- `overflow: hidden` on the image box keeps the zoomed image inside the card.
- `transition` makes changes smooth instead of instant.
- `.card:hover .img-box img { transform: scale(1.15) }` zooms the image when the mouse is over the card.
- `button:hover` changes the button background color.
- `box-shadow` on hover gives a lifted look.
- `text-decoration: line-through` is used to show the old price.

## Question 2 - React E-Commerce SPA

**Run:**
```
cd question-2
npm install
npm run dev
```
Open http://localhost:5173

**Files**
- `src/App.jsx` - header written as a JSX template, holds the username.
- `src/components/Navbar.jsx` - functional component, shows `Hello, Rahul!` using a template literal.
- `src/components/ProductList.jsx` - class component, keeps the products array in `this.state`.
- `src/components/ProductItem.jsx` - stateless component, only receives props and shows them.

**Theory**
- **SPA (Single Page Application):** only one HTML page is loaded. React updates parts of the page without reloading.
- **JSX:** JavaScript XML. Lets us write HTML-like code inside JavaScript. Babel/Vite converts it to `React.createElement()` calls.
- **JSX template:** a piece of JSX stored in a variable, e.g. `const header = <header>...</header>`.
- **JSX attributes:** values passed to elements with `{}`, e.g. `<img src={image} alt={name} />`. `class` becomes `className`.
- **Expressions in JSX:** any JS expression inside `{}`. Discount price: `{price - (price * discount) / 100}`.
- **Template literals:** strings in backticks with `${}` - `` `Hello, ${username}!` ``.
- **Functional component:** a JS function that returns JSX.
- **Class component:** extends `React.Component`, has `render()`, can have `state` and lifecycle methods.
- **Stateless component:** has no state, only uses props. Same output for same props.
- **Props:** data passed from parent to child. Read-only.
- **key:** unique value given to list items so React can track them.
- **Vite:** a fast build tool / dev server used to run the React app.

## Viva Questions and Answers

**1. What is an SPA? How is it different from a multi page app?**
SPA (Single Page Application) loads one HTML page once; after that JavaScript (React) changes only the needed parts. A multi page app loads a new HTML page from the server for every link, so the full page reloads. SPA feels faster.

**2. What is JSX? Can the browser read JSX directly?**
JSX (JavaScript XML) lets us write HTML-like code inside JavaScript. The browser cannot read it directly; Babel/Vite converts it into `React.createElement()` calls (plain JS).

**3. Why do we use `className` instead of `class` in JSX?**
`class` is a reserved keyword in JavaScript (used for classes), so JSX uses `className`. Similarly `for` becomes `htmlFor`.

**4. Difference between functional and class components.**
Functional component is a plain function that returns JSX; uses hooks (useState, useEffect) for state. Class component extends `React.Component`, must have `render()`, uses `this.state`, `this.setState` and lifecycle methods. Functional components are shorter and preferred today.

**5. What is a stateless component?**
A component that has no state of its own. It only receives props and displays them. Same props always give the same output. Example: ProductItem.

**6. What are props? Can a child change its props?**
Props (properties) are data passed from parent to child like attributes: `<ProductItem name="Laptop" />`. They are read-only, the child cannot change them.

**7. Why do we need `key` in lists?**
`key` gives each list item a unique identity so React can find which items were added, removed or changed and update only those, instead of re-rendering the whole list.

**8. What is a template literal?**
A string written in backticks that can include variables using `${}` and can span multiple lines: `` `Hello, ${username}!` ``.

**9. What does `transform: scale()` do? What does `transition` do?**
`scale(1.15)` makes the element 1.15 times bigger (zoom). `transition` makes the change happen smoothly over time, e.g. `transition: transform 0.4s`.

**10. Why is `overflow: hidden` used in the image box?**
When the image zooms, it becomes bigger than its box. `overflow: hidden` cuts off the extra part so the image stays inside the card.

**11. What is the virtual DOM?**
A lightweight copy of the real DOM kept in memory. When state changes, React creates a new virtual DOM, compares it with the old one (diffing) and updates only the changed parts in the real DOM. This makes updates fast.

**12. What is the use of `render()` in a class component?**
`render()` returns the JSX that should be shown on screen. React calls it every time state or props change.
