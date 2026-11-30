# Set 5

## Question 1 - Restaurant Online Orders Backend (Node http)

**Run:**
```
cd question-1
npm install
npm run dev
```

| URL | What it does |
|-----|------|
| http://localhost:3000/about | about page (HTML) |
| http://localhost:3000/menu | full menu |
| http://localhost:3000/menu?category=pizza | only pizzas (url module query) |
| http://localhost:3000/order?id=1&qty=2 | places order, calculates bill, fires event |

When an order is placed, the terminal prints `Order received: ...` - this comes from the EventEmitter listener.

**Theory**
- **http module:** `http.createServer()` creates the server. We check `pathname` to decide which page to send.
- **res.writeHead(status, headers)** sets status code and content type. **res.end()** sends the response.
- **url module:** `new URL(req.url, base)`; `searchParams.get('category')` reads the query string value.
- **Query string:** the part after `?` in a URL - `key=value` pairs joined by `&`.
- **Callback for bill:** `calculateBill(item, qty, callback)` - adds 5% GST and returns the bill through the callback.
- **EventEmitter:** from the `events` module. `on('orderReceived', fn)` registers a listener, `emit('orderReceived', data)` fires it.

## Question 2 - Simple Calculator (JavaScript)

**Run:** open `question-2/index.html` in a browser.

**Theory**
- Separate functions for add, subtract, multiply and divide.
- `parseFloat()` converts input text into numbers. `isNaN()` checks for invalid input.
- `switch` picks the operation. Division by zero is handled.
- `document.getElementById()` gets elements, `innerText` shows the result.

## Viva Questions
1. How do you create a server without Express?
2. What is a query string? How do you read it in Node?
3. What is `res.writeHead()` and `res.end()`?
4. What is EventEmitter? Explain `on` and `emit`.
5. Can one event have many listeners?
6. Why use a callback for bill calculation?
7. What is the difference between `==` and `===`?
8. What does `parseFloat` do? What is `NaN`?
9. Why do we need to check for division by zero?
10. What is the DOM?
