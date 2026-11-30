# Set 2

## Question 1 - Student Marksheet Table

**Run:** open `question-1/index.html` in a browser.

**Theory**
- Table tags: `<table>`, `<thead>`, `<tbody>`, `<tfoot>`, `<tr>` (row), `<th>` (heading cell), `<td>` (data cell).
- `colspan` merges cells across columns, `rowspan` merges across rows.
- `border-collapse: collapse` joins the double borders into a single border.
- `tbody tr:nth-child(even)` selects every second row - used for alternate row colors (zebra stripes).
- `tbody tr:hover` changes row color when the mouse is on it.
- `td:first-child` gives a custom left border to the first column.

## Question 2 - Contact Manager (React)

**Run:**
```
cd question-2
npm install
npm run dev
```
Open http://localhost:5173

**Files**
- `App.jsx` - header JSX, holds the contacts list in state, add and delete functions.
- `components/ContactForm.jsx` - class component with a controlled form.
- `components/ContactList.jsx` - functional component that shows contacts.

**Theory**
- **Object destructuring:** taking values out of an object into variables: `const { name, value } = e.target`.
- **Template literals:** `` `Total contacts: ${contacts.length}` ``.
- **Spread operator:** `[...contacts, newContact]` makes a new array with the new item.
- **Controlled component:** the input value comes from state and changes through `onChange`.
- **setState:** updates state in a class component and re-renders the component.
- **useState:** hook for state in a functional component.
- **Lifting state up:** contacts are kept in the parent (`App`) so both form and list can use them.
- **Passing functions as props:** `onAdd` and `onDelete` let the child send data back to the parent.
- `e.preventDefault()` stops the form from reloading the page.

## Viva Questions
1. What is the difference between `<th>` and `<td>`?
2. What does `nth-child(even)` do?
3. What is `border-collapse`?
4. What is object destructuring? Give an example.
5. What is a controlled component?
6. Difference between state and props.
7. Why do we call `e.preventDefault()` on form submit?
8. How does a child component send data to the parent?
9. What is the spread operator?
10. Difference between `setState` and `useState`.
11. Why should we not change state directly?
