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

## Viva Questions and Answers

**1. How do you create a server without Express?**
Using the built-in http module: `http.createServer((req, res) => {...}).listen(3000)` and checking `req.url` / pathname to decide the response.

**2. What is a query string? How do you read it in Node?**
The part after `?` in a URL, e.g. `?category=pizza`. In Node: `const u = new URL(req.url, 'http://localhost'); u.searchParams.get('category')`.

**3. What is `res.writeHead()` and `res.end()`?**
`writeHead(200, {'Content-Type': 'application/json'})` sets the status code and headers. `end(data)` sends the data and finishes the response.

**4. What is EventEmitter? Explain `on` and `emit`.**
A class from the `events` module for creating and handling custom events. `on('orderReceived', fn)` registers a listener. `emit('orderReceived', data)` fires the event and runs all its listeners.

**5. Can one event have many listeners?**
Yes. All listeners run in the order they were added. (Default warning limit is 10, can be changed with `setMaxListeners`.)

**6. Why use a callback for bill calculation?**
To show asynchronous style: the calculation (simulated with setTimeout) finishes later and gives the result to the callback without blocking other requests.

**7. What is the difference between `==` and `===`?**
`==` converts types before comparing (`'5' == 5` is true). `===` checks value and type (`'5' === 5` is false).

**8. What does `parseFloat` do? What is `NaN`?**
`parseFloat('12.5')` converts a string into a decimal number. NaN means Not a Number - result of an invalid number operation; checked with `isNaN()`.

**9. Why do we need to check for division by zero?**
In JS, x/0 gives `Infinity`, which is not a meaningful answer, so we show a message instead.

**10. What is the DOM?**
Document Object Model - a tree structure of the HTML page that JavaScript can read and change (e.g. `document.getElementById('result').innerText = ...`).
