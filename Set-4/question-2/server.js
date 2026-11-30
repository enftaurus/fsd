const express = require('express')
const http = require('http')
const { URL } = require('url')
const fs = require('fs')

const app = express()
app.use(express.json())

let employees = [
  { id: 1, name: 'Rahul', basic: 30000 },
  { id: 2, name: 'Priya', basic: 45000 },
]

// Callback based payroll calculation (setTimeout simulates slow work)
function calculatePayroll(emp, callback) {
  setTimeout(() => {
    if (!emp) return callback('Employee not found', null)
    const hra = emp.basic * 0.2
    const da = emp.basic * 0.1
    const pf = emp.basic * 0.12
    const net = emp.basic + hra + da - pf
    callback(null, { ...emp, hra, da, pf, netSalary: net })
  }, 500)
}

app.get('/employees', (req, res) => {
  res.json(employees)
})

app.post('/employees', (req, res) => {
  const { name, basic } = req.body
  if (!name || !basic) {
    return res.status(400).json({ message: 'name and basic are required' })
  }
  const emp = { id: employees.length + 1, name, basic: Number(basic) }
  employees.push(emp)
  res.status(201).json(emp)
})

app.get('/employees/:id', (req, res) => {
  // URL module used to extract the id from the url
  const myUrl = new URL(req.url, `http://${req.headers.host}`)
  const id = Number(myUrl.pathname.split('/')[2])

  const emp = employees.find((e) => e.id === id)
  calculatePayroll(emp, (err, result) => {
    if (err) return res.status(404).json({ message: err })
    res.json(result)
  })
})

// Blocking vs non-blocking file read
app.get('/fs-demo', (req, res) => {
  const steps = []
  steps.push('1. Start')

  const data = fs.readFileSync('data.txt', 'utf8') // blocking
  steps.push('2. readFileSync finished: ' + data.trim())

  fs.readFile('data.txt', 'utf8', (err, data) => { // non-blocking
    steps.push('4. readFile callback finished: ' + data.trim())
    res.json(steps)
  })

  steps.push('3. Code after readFile runs without waiting')
})

app.listen(3000, () => console.log('Payroll API running on http://localhost:3000'))

// Separate health check server using http module
const healthServer = http.createServer((req, res) => {
  if (req.url === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' })
    res.end(JSON.stringify({ status: 'UP', time: new Date().toLocaleString() }))
  } else {
    res.writeHead(404, { 'Content-Type': 'text/plain' })
    res.end('Not Found')
  }
})

healthServer.listen(4000, () => console.log('Health server running on http://localhost:4000/health'))
