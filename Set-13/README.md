# Set 13

## Question 1 - Largest Number in User Input

**Run:** open `question-1/index.html`, type numbers like `4, 19, 7` and click Find.

**Theory**
- Input is a string. `split(',')` breaks it into parts, `map(Number)` converts each part to a number.
- Loop through the array and keep the largest value seen so far.
- `filter(!isNaN)` removes invalid entries.

## Question 2 - Library Books Management Backend (Express)

**Run:**
```
cd question-2
npm install
npm run dev
```

| Method | URL | What it does |
|--------|-----|------|
| GET | http://localhost:3000/books | all books |
| POST | /books/add | add a book |
| PUT | /books/:id | update a book |
| GET | /search?title=wings | search by title (url module) |
| POST | /books/:id/issue | issue a book, fires "Book Issued" event |
| GET | /books/:id/history | loan history (callback) |
| GET | /fs-demo | blocking vs non-blocking |
| GET | http://localhost:4000/status | status server (http module) |

On start, a daily report file is created in `reports/report-YYYY-MM-DD.txt` (fs module).

```
curl -X POST http://localhost:3000/books/add -H "Content-Type: application/json" -d '{"title":"Godan","author":"Premchand"}'
curl -X PUT http://localhost:3000/books/2 -H "Content-Type: application/json" -d '{"available":false}'
curl -X POST http://localhost:3000/books/1/issue -H "Content-Type: application/json" -d '{"student":"Amit"}'
```

**Theory**
- **fs module:** `fs.writeFile(path, text, callback)` creates / overwrites a file. `fs.mkdirSync` creates the folder.
- **http module:** separate server on port 4000 for `/status`.
- **url module:** `searchParams.get('title')` reads `?title=`.
- **EventEmitter:** `libraryEvents.emit('Book Issued', book, student)` - listener prints a message in the terminal.
- **Callback:** `getLoanHistory(bookId, callback)` returns history after a small delay.
- **Blocking vs non-blocking:** `readFileSync` vs `readFile`.
- **Express routes:** `app.get`, `app.post`, `app.put`. `:id` is a route parameter read with `req.params.id`.

## Viva Questions and Answers

**1. How do you convert a string of numbers into an array?**
`'4, 9, 2'.split(',').map(n => Number(n.trim()))` gives `[4, 9, 2]`.

**2. What is `map()`? What is `filter()`?**
`map()` creates a new array by changing every element. `filter()` creates a new array with only the elements that pass a condition.

**3. What is the fs module? Name some fs methods.**
Built-in Node module for working with files: readFile, readFileSync, writeFile, appendFile, unlink (delete), mkdir, existsSync.

**4. Difference between `writeFile` and `appendFile`.**
`writeFile` creates the file or overwrites its content. `appendFile` adds content to the end of the file.

**5. How do you read query parameters in Node?**
With url module: `new URL(req.url, base).searchParams.get('title')`. In Express also `req.query.title`.

**6. What is EventEmitter? How do you pass data with an event?**
A class from the events module for custom events. Data is passed as extra arguments: `emit('Book Issued', book, student)` and received in `on('Book Issued', (book, student) => {...})`.

**7. What is a route parameter?**
A variable part of the URL path defined with `:`, like `/books/:id`. Read using `req.params.id`.

**8. What is callback hell? How do promises / async-await help?**
Many nested callbacks that make code hard to read (pyramid shape). Promises use `.then()` chains and async/await lets us write async code like normal step-by-step code.

**9. Why use two servers (3000 and 4000)?**
To show the http module separately: 3000 is the Express API and 4000 is a small status server. In real projects a separate status/health server is used by monitoring tools.

**10. Difference between POST and PUT.**
POST creates a new resource (each call adds a new one). PUT updates an existing resource at a known id (calling it again gives the same result - idempotent).
