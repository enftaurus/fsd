const http = require('http')
const { URL } = require('url')
const EventEmitter = require('events')

let patients = [
  { id: 1, name: 'Ramesh', age: 45, room: 101, type: 'General' },
  { id: 2, name: 'Sita', age: 30, room: 202, type: 'ICU' },
  { id: 3, name: 'Arjun', age: 60, room: 101, type: 'General' },
]

// events module
const hospitalEvents = new EventEmitter()
hospitalEvents.on('patientAdmitted', (p) => {
  console.log(`patientAdmitted: ${p.name} admitted to room ${p.room} (${p.type})`)
})

// callback based admission
function admitPatient(data, callback) {
  setTimeout(() => {
    if (!data.name || !data.room) return callback('name and room are required')
    const patient = {
      id: patients.length + 1,
      name: data.name,
      age: Number(data.age) || 0,
      room: Number(data.room),
      type: data.type || 'General',
    }
    patients.push(patient)
    callback(null, patient)
  }, 300)
}

function sendJSON(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json' })
  res.end(JSON.stringify(data))
}

const server = http.createServer((req, res) => {
  const myUrl = new URL(req.url, `http://${req.headers.host}`)

  if (myUrl.pathname === '/health-check') {
    sendJSON(res, 200, { status: 'OK', uptime: process.uptime() })
  } else if (myUrl.pathname === '/patients' && req.method === 'GET') {
    // filter using url module: /patients?room=101&type=ICU
    const room = myUrl.searchParams.get('room')
    const type = myUrl.searchParams.get('type')
    let result = patients
    if (room) result = result.filter((p) => p.room === Number(room))
    if (type) result = result.filter((p) => p.type.toLowerCase() === type.toLowerCase())
    sendJSON(res, 200, result)
  } else if (myUrl.pathname === '/patients' && req.method === 'POST') {
    let body = ''
    req.on('data', (chunk) => (body += chunk))
    req.on('end', () => {
      let data
      try {
        data = JSON.parse(body)
      } catch {
        return sendJSON(res, 400, { message: 'Invalid JSON' })
      }
      admitPatient(data, (err, patient) => {
        if (err) return sendJSON(res, 400, { message: err })
        hospitalEvents.emit('patientAdmitted', patient)
        sendJSON(res, 201, patient)
      })
    })
  } else {
    sendJSON(res, 404, { message: 'Route not found' })
  }
})

server.listen(3000, () => console.log('Hospital API running on http://localhost:3000'))
