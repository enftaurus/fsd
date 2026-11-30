# Set 15

## Question 1 - Employee Payroll REST API

Same as Set 4 Question 2. See [Set-4/README.md](../Set-4/README.md) for full theory.

**Run:**
```
cd question-1
npm install
npm run dev
```

- Health check server (http module): http://localhost:4000/health
- URL module extracts id: http://localhost:3000/employees/1
- Callback payroll calculation: `calculatePayroll(emp, callback)` gives HRA, DA, PF and net salary.

## Question 2 - Hospital Patient Record API (Node http)

**Run:**
```
cd question-2
npm install
npm run dev
```

| Method | URL | What it does |
|--------|-----|------|
| GET | http://localhost:3000/health-check | server health |
| GET | /patients | all patients |
| GET | /patients?room=101 | filter by room |
| GET | /patients?type=ICU | filter by type |
| POST | /patients | admit patient (callback + event) |

```
curl -X POST http://localhost:3000/patients -H "Content-Type: application/json" -d '{"name":"Meena","age":35,"room":303,"type":"ICU"}'
```

**Theory**
- **http server:** `http.createServer()`; we check `pathname` and `req.method` to route requests.
- **Reading POST body without Express:** listen to `req.on('data')` to collect chunks and `req.on('end')` to parse the JSON.
- **url module:** `searchParams.get('room')` and `searchParams.get('type')` filter the patient list.
- **Callback admission:** `admitPatient(data, callback)` validates and saves, then calls `callback(err, patient)`.
- **events module:** after admission `hospitalEvents.emit('patientAdmitted', patient)`; the listener logs it.
- `process.uptime()` gives how long the server has been running (seconds).

## Viva Questions and Answers

**1. How do you read a POST body using only the http module?**
The body comes in chunks. Collect them with `req.on('data', chunk => body += chunk)` and when `req.on('end')` fires, parse it with `JSON.parse(body)`.

**2. What is a stream? What are the `data` and `end` events?**
A stream sends data piece by piece instead of all at once. `data` fires for each chunk received; `end` fires when all data has arrived.

**3. How do you filter data using query parameters?**
Read the values with `searchParams.get('room')` and `get('type')`, then use `array.filter()` to keep only matching patients.

**4. What is a health check endpoint used for?**
A simple URL that tells if the server is running (returns status OK). Used by monitoring tools and load balancers.

**5. What is the events module? Explain `on`, `emit`, `once`.**
Built-in module providing EventEmitter. `on` adds a listener that runs every time, `emit` fires the event, `once` adds a listener that runs only the first time.

**6. What is an error-first callback?**
A callback where the first parameter is the error and second is the result: `callback(err, patient)`. If err is null, the operation succeeded.

**7. Difference between Express and the plain http module.**
With http we parse URLs, methods and the body manually. Express gives easy routing (`app.get`), middleware, `req.params`, `req.body`, `res.json` - less code.

**8. What is `JSON.parse` and `JSON.stringify`?**
`JSON.parse` converts a JSON string into a JS object. `JSON.stringify` converts a JS object into a JSON string (to send in a response).
