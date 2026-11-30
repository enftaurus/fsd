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

## Viva Questions
1. How do you read a POST body using only the http module?
2. What is a stream? What are the `data` and `end` events?
3. How do you filter data using query parameters?
4. What is a health check endpoint used for?
5. What is the events module? Explain `on`, `emit`, `once`.
6. What is an error-first callback?
7. Difference between Express and the plain http module.
8. What is `JSON.parse` and `JSON.stringify`?
