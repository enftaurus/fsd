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

## Viva Questions and Answers

**1. What is the difference between `<th>` and `<td>`?**
`<th>` is a table heading cell (bold and centered by default). `<td>` is a normal data cell.

**2. What does `nth-child(even)` do?**
Selects every 2nd element (2, 4, 6...). Used on table rows to give alternate colors (zebra stripes). `odd` selects 1, 3, 5...

**3. What is `border-collapse`?**
By default each cell has its own border, so borders look double. `border-collapse: collapse` merges them into a single border.

**4. What is object destructuring? Give an example.**
Taking properties out of an object into variables in one line: `const { name, phone } = contact` instead of `const name = contact.name`.

**5. What is a controlled component?**
A form input whose value comes from state (`value={this.state.name}`) and is updated with `onChange`. React fully controls the input value.

**6. Difference between state and props.**
Props are passed from parent, read-only. State is owned and managed inside the component and can be changed with setState/useState. Changing either re-renders the component.

**7. Why do we call `e.preventDefault()` on form submit?**
By default a form submit reloads the page, which would reset the React app. `preventDefault()` stops that default behaviour.

**8. How does a child component send data to the parent?**
The parent passes a function as a prop (`onAdd={addContact}`). The child calls it with data (`this.props.onAdd(contact)`), so the parent receives it.

**9. What is the spread operator?**
`...` expands an array or object. `[...contacts, newOne]` creates a new array with old items plus the new one. `{...obj, id: 1}` copies an object and adds a field.

**10. Difference between `setState` and `useState`.**
`setState` is used in class components (`this.setState({...})`) and merges the new values. `useState` is a hook in functional components that returns `[value, setValue]`; setValue replaces the value.

**11. Why should we not change state directly?**
If we write `this.state.x = 5`, React does not know about the change, so it does not re-render. setState tells React to update the UI.
