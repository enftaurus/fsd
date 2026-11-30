const express = require('express')
const mongoose = require('mongoose')
const EventEmitter = require('events')
const fs = require('fs')
const Student = require('./models/Student')

const app = express()
app.use(express.json())

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/studentdb'

mongoose
  .connect(MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch((err) => console.log('MongoDB error:', err.message))

// Events module
const studentEvents = new EventEmitter()
studentEvents.on('studentCreated', (s) => {
  console.log(`Student Created: ${s.name} (Roll ${s.rollNo})`)
})

// Callback based DB functions
function getStudents(callback) {
  Student.find().then((data) => callback(null, data)).catch((err) => callback(err))
}

function addStudent(data, callback) {
  Student.create(data).then((s) => callback(null, s)).catch((err) => callback(err))
}

function updateStudent(id, data, callback) {
  Student.findByIdAndUpdate(id, data, { new: true })
    .then((s) => callback(null, s))
    .catch((err) => callback(err))
}

function deleteStudent(id, callback) {
  Student.findByIdAndDelete(id).then((s) => callback(null, s)).catch((err) => callback(err))
}

// Redirect / to /students
app.get('/', (req, res) => {
  res.redirect('/students')
})

app.get('/students', (req, res) => {
  getStudents((err, students) => {
    if (err) return res.status(500).json({ message: err.message })
    res.json(students)
  })
})

app.post('/students', (req, res) => {
  addStudent(req.body, (err, student) => {
    if (err) return res.status(400).json({ message: err.message })
    studentEvents.emit('studentCreated', student)
    res.status(201).json(student)
  })
})

app.put('/students/:id', (req, res) => {
  updateStudent(req.params.id, req.body, (err, student) => {
    if (err) return res.status(400).json({ message: err.message })
    if (!student) return res.status(404).json({ message: 'Student not found' })
    res.json(student)
  })
})

app.delete('/students/:id', (req, res) => {
  deleteStudent(req.params.id, (err, student) => {
    if (err) return res.status(400).json({ message: err.message })
    if (!student) return res.status(404).json({ message: 'Student not found' })
    res.json({ message: 'Student deleted', student })
  })
})

// Blocking vs non-blocking file read
app.get('/fs-demo', (req, res) => {
  const steps = []
  steps.push('1. Start')
  const data = fs.readFileSync('data.txt', 'utf8')
  steps.push('2. readFileSync (blocking) done: ' + data.trim())

  fs.readFile('data.txt', 'utf8', (err, data) => {
    steps.push('4. readFile (non-blocking) done: ' + data.trim())
    res.json(steps)
  })
  steps.push('3. This line runs before readFile finishes')
})

app.listen(3000, () => console.log('Server running on http://localhost:3000'))
