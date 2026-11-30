# Set 8

## Question 1 - Registration Form with Validation

**Run:** open `question-1/index.html` and try submitting with wrong values.

**Theory** - HTML5 validation is done by the browser, no JavaScript needed.

| Attribute | Use |
|-----------|-----|
| `required` | field cannot be empty |
| `type="email"` | must be a valid email |
| `type="url"` | must be a valid URL |
| `pattern` | must match a regular expression, e.g. `[0-9]{10}` |
| `minlength` / `maxlength` | min / max number of characters |
| `min` / `max` | min / max value for numbers and dates |
| `title` | message shown when pattern fails |

- CSS pseudo classes `:valid` and `:invalid` style fields as green / red.

## Question 2 - Props from Parent to Child (React)

**Run:**
```
cd question-2
npm install
npm run dev
```
Open http://localhost:5173

**Theory**
- `App` is the parent. It has the product array and passes each product to `ProductDetails` as props:
  `<ProductDetails name={p.name} price={p.price} />`.
- The child reads them as `props.name`, `props.price`.
- Props are **read-only**. Data flows one way: parent to child.
- The ternary operator is used for conditional text: `{props.inStock ? 'In Stock' : 'Out of Stock'}`.

## Viva Questions
1. What does `required` do?
2. What is the `pattern` attribute? Write a pattern for a 10-digit phone number.
3. Difference between `maxlength` and `max`.
4. What are `:valid` and `:invalid`?
5. Is HTML validation enough for security? (No - server side validation is also needed.)
6. What are props?
7. Can a child component change props?
8. What is one-way data flow?
9. What is prop drilling?
10. How do you give default values to props?
