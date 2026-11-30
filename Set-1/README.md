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

## Viva Questions
1. What is an SPA? How is it different from a multi page app?
2. What is JSX? Can the browser read JSX directly?
3. Why do we use `className` instead of `class` in JSX?
4. Difference between functional and class components.
5. What is a stateless component?
6. What are props? Can a child change its props?
7. Why do we need `key` in lists?
8. What is a template literal?
9. What does `transform: scale()` do? What does `transition` do?
10. Why is `overflow: hidden` used in the image box?
11. What is the virtual DOM?
12. What is the use of `render()` in a class component?
