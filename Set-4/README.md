# Set 4

## Question 1 - Form with Fieldset and Legend

**Run:** open `question-1/index.html` in a browser.

**Theory**
- `<fieldset>` groups related fields together and draws a box around them.
- `<legend>` gives a title to the fieldset.
- Custom checkbox / radio: the real input is hidden (`display: none`) and a `span` next to it is styled. `input:checked + span` styles the span when the input is checked. Clicking the label still toggles the hidden input.
- `+` is the adjacent sibling selector.
- `:focus` styles an input when it is active (blue border and glow here).

## Question 2 - Employee Payroll REST API (Express)

**Run:**
```
cd question-2
npm install
npm run dev
```

| URL | What it does |
|-----|------|
| GET http://localhost:3000/employees | all employees |
| GET http://localhost:3000/employees/1 | one employee with salary calculated |
| POST http://localhost:3000/employees | add employee |
| GET http://localhost:3000/fs-demo | blocking vs non-blocking order |
| GET http://localhost:4000/health | separate health server (http module) |

```
curl -X POST http://localhost:3000/employees -H "Content-Type: application/json" -d '{"name":"Kiran","basic":25000}'
```

**Theory**
- **REST API:** uses HTTP methods (GET, POST, PUT, DELETE) on URLs (resources). Data is sent as JSON.
- **Express:** a Node.js framework for routes and middleware. `express.json()` reads JSON body into `req.body`.
- **http module:** built-in module to create a server: `http.createServer((req, res) => {...}).listen(4000)`. Used here for a separate health check server.
- **url module:** `new URL(req.url, base)` gives `pathname` and `searchParams`. Here the id is taken from the path `/employees/2`.
- **Callback:** a function passed to another function and called when the work is done. `calculatePayroll(emp, (err, result) => {...})`. First argument is the error (error-first callback).
- **Payroll:** HRA = 20%, DA = 10%, PF = 12% of basic. Net = basic + HRA + DA - PF.
- **Blocking (sync):** `fs.readFileSync` stops everything until the file is read.
- **Non-blocking (async):** `fs.readFile` starts reading and moves on; the callback runs later. That is why step 3 prints before step 4.
- **Status codes:** 200 OK, 201 Created, 400 Bad Request, 404 Not Found, 500 Server Error.

## Viva Questions and Answers

**1. What is the use of `<fieldset>` and `<legend>`?**
`<fieldset>` groups related form fields and draws a border around them. `<legend>` gives a caption/title to that group. Helps readability and accessibility.

**2. How did you make a custom checkbox?**
Hid the real checkbox with `display: none`, placed a `span` after it and styled the span as a box. `input:checked + span` changes the span color when checked. Clicking the label still toggles the hidden input.

**3. What is REST? What are the HTTP methods?**
REST (Representational State Transfer) is a style of API design where each URL is a resource and HTTP methods say the action: GET (read), POST (create), PUT (update/replace), PATCH (partial update), DELETE (remove). It is stateless and usually uses JSON.

**4. What is Express? What is middleware?**
Express is a lightweight Node.js framework for creating servers and routes easily. Middleware is a function `(req, res, next)` that runs before the route handler, e.g. to parse JSON, log or check login.

**5. What does `express.json()` do?**
It is a built-in middleware that reads the JSON body of a request and puts it in `req.body`.

**6. Difference between `req.params`, `req.query` and `req.body`.**
`req.params` - values from the URL path (`/employees/:id` -> id). `req.query` - values after `?` (`?page=2`). `req.body` - data sent in the body of POST/PUT.

**7. How do you create a server with the http module?**
`const http = require('http'); http.createServer((req, res) => { res.end('Hello') }).listen(4000)`.

**8. What is a callback? What is an error-first callback?**
A callback is a function passed into another function to be called later when work is done. Error-first means the first argument is the error (null if none) and the second is the result: `callback(err, data)`.

**9. Difference between `readFileSync` and `readFile`.**
`readFileSync` is blocking: the program waits until the file is read. `readFile` is non-blocking: it starts reading and continues; the result comes later in a callback.

**10. Why is Node.js called non-blocking?**
Slow work like file and network I/O is given to the system in the background. Node continues with other code and handles the result later through callbacks, so one slow task does not stop others.

**11. What is the event loop?**
The mechanism that lets single-threaded Node do async work. It keeps checking if the call stack is empty and then takes finished callbacks from the queue and runs them.

**12. What do status codes 200, 201, 404 and 500 mean?**
200 OK (success), 201 Created (new resource made), 404 Not Found, 500 Internal Server Error.
