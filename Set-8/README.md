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

## Viva Questions and Answers

**1. What does `required` do?**
The form cannot be submitted if that field is empty; the browser shows a message.

**2. What is the `pattern` attribute? Write a pattern for a 10-digit phone number.**
It checks the value against a regular expression. 10-digit phone: `pattern="[0-9]{10}"`.

**3. Difference between `maxlength` and `max`.**
`maxlength` limits the number of characters in text. `max` limits the value of a number or date input.

**4. What are `:valid` and `:invalid`?**
CSS pseudo classes that match inputs that pass or fail validation. Used to show green/red borders.

**5. Is HTML validation enough for security?**
No. Users can turn it off or send requests directly. Validation must also be done on the server.

**6. What are props?**
Data passed from parent component to child component, like HTML attributes. Read in the child as `props.name`.

**7. Can a child component change props?**
No, props are read-only. To change data, the parent changes its state and passes new props.

**8. What is one-way data flow?**
Data flows only from parent to child through props. The child sends changes back only by calling functions given by the parent.

**9. What is prop drilling?**
Passing props through many levels of components that do not need them, just to reach a deep child. Solved with Context API or Redux.

**10. How do you give default values to props?**
Using default values in destructuring: `function ProductDetails({ price = 0 })`, or `ProductDetails.defaultProps = { price: 0 }` (older way).
