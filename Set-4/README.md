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

## Viva Questions
1. What is the use of `<fieldset>` and `<legend>`?
2. How did you make a custom checkbox?
3. What is REST? What are the HTTP methods?
4. What is Express? What is middleware?
5. What does `express.json()` do?
6. Difference between `req.params`, `req.query` and `req.body`.
7. How do you create a server with the http module?
8. What is a callback? What is an error-first callback?
9. Difference between `readFileSync` and `readFile`.
10. Why is Node.js called non-blocking?
11. What is the event loop?
12. What do status codes 200, 201, 404 and 500 mean?
