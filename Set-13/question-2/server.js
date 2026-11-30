const express = require('express')
const http = require('http')
const { URL } = require('url')
const fs = require('fs')
const EventEmitter = require('events')

const app = express()
app.use(express.json())

let books = [
  { id: 1, title: 'Wings of Fire', author: 'A.P.J. Abdul Kalam', available: true },
  { id: 2, title: 'The Alchemist', author: 'Paulo Coelho', available: true },
  { id: 3, title: 'Let Us C', author: 'Yashavant Kanetkar', available: false },
]

const loans = [
  { bookId: 3, student: 'Rahul', date: '2026-11-20' },
  { bookId: 1, student: 'Priya', date: '2026-10-02' },
]

// EventEmitter - "Book Issued" event
const libraryEvents = new EventEmitter()
libraryEvents.on('Book Issued', (book, student) => {
  console.log(`Book Issued: "${book.title}" to ${student}`)
})

// FS module - create daily report file
function createDailyReport() {
  const date = new Date().toISOString().slice(0, 10)
  const issued = books.filter((b) => !b.available).length
  const text = `Library Report - ${date}\nTotal books: ${books.length}\nIssued: ${issued}\n`
  fs.mkdirSync('reports', { recursive: true })
  fs.writeFile(`reports/report-${date}.txt`, text, (err) => {
    if (err) console.log('Report error:', err.message)
    else console.log(`Daily report created: reports/report-${date}.txt`)
  })
}
createDailyReport()

// Callback based function for loan history
function getLoanHistory(bookId, callback) {
  setTimeout(() => {
    const history = loans.filter((l) => l.bookId === bookId)
    callback(null, history)
  }, 300)
}

app.get('/books', (req, res) => {
  res.json(books)
})

app.post('/books/add', (req, res) => {
  const { title, author } = req.body
  if (!title || !author) {
    return res.status(400).json({ message: 'title and author are required' })
  }
  const book = { id: books.length + 1, title, author, available: true }
  books.push(book)
  res.status(201).json(book)
})

app.put('/books/:id', (req, res) => {
  const book = books.find((b) => b.id === Number(req.params.id))
  if (!book) return res.status(404).json({ message: 'Book not found' })
  Object.assign(book, req.body)
  res.json(book)
})

// URL module - /search?title=wings
app.get('/search', (req, res) => {
  const myUrl = new URL(req.url, `http://${req.headers.host}`)
  const title = (myUrl.searchParams.get('title') || '').toLowerCase()
  res.json(books.filter((b) => b.title.toLowerCase().includes(title)))
})

// issue a book - fires the event
app.post('/books/:id/issue', (req, res) => {
  const book = books.find((b) => b.id === Number(req.params.id))
  if (!book) return res.status(404).json({ message: 'Book not found' })
  if (!book.available) return res.status(400).json({ message: 'Book already issued' })

  const student = req.body.student || 'Unknown'
  book.available = false
  loans.push({ bookId: book.id, student, date: new Date().toISOString().slice(0, 10) })
  libraryEvents.emit('Book Issued', book, student)
  res.json({ message: `Book issued to ${student}`, book })
})

app.get('/books/:id/history', (req, res) => {
  getLoanHistory(Number(req.params.id), (err, history) => {
    res.json(history)
  })
})

// Blocking vs non-blocking
app.get('/fs-demo', (req, res) => {
  const steps = ['1. Start']
  const data = fs.readFileSync('data.txt', 'utf8')
  steps.push('2. readFileSync (blocking) done: ' + data.trim())

  fs.readFile('data.txt', 'utf8', (err, data) => {
    steps.push('4. readFile (non-blocking) done: ' + data.trim())
    res.json(steps)
  })
  steps.push('3. This line runs before readFile finishes')
})

app.listen(3000, () => console.log('Library API running on http://localhost:3000'))

// HTTP server for /status
http
  .createServer((req, res) => {
    if (req.url === '/status') {
      res.writeHead(200, { 'Content-Type': 'application/json' })
      res.end(JSON.stringify({ status: 'Library server is running', books: books.length }))
    } else {
      res.writeHead(404)
      res.end('Not Found')
    }
  })
  .listen(4000, () => console.log('Status server running on http://localhost:4000/status'))
