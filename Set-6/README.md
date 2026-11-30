# Set 6

## Question 1 - Personal Portfolio (Semantic HTML5)

**Run:** open `question-1/index.html` in a browser.

**Theory**
- Semantic tags describe the meaning of content: `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<address>`, `<footer>`.
- Benefits: better for search engines (SEO), screen readers (accessibility) and easier to read code.
- Nav links use `href="#about"` to jump to the section with `id="about"` on the same page.
- `scroll-behavior: smooth` makes the jump smooth. `position: sticky` keeps the header on top while scrolling.

## Question 2 - Student Management Backend (Node + Express + MongoDB)

**Needs MongoDB running** on `mongodb://127.0.0.1:27017` (install MongoDB Community, or use Docker:
`docker run -d -p 27017:27017 mongo`). To use MongoDB Atlas instead, set `MONGO_URI` before running.

**On Windows / MongoDB not installed:** follow [question-2/MONGODB_WINDOWS_SETUP.md](question-2/MONGODB_WINDOWS_SETUP.md) - full steps from install to testing.

**Run:**
```
cd question-2
npm install
npm run dev
```

| Method | URL | What it does |
|--------|-----|------|
| GET | http://localhost:3000/ | redirects to /students |
| GET | /students | list all students |
| POST | /students | add student (fires "Student Created" event) |
| PUT | /students/:id | update student |
| DELETE | /students/:id | delete student |
| GET | /fs-demo | blocking vs non-blocking read |

```
curl -X POST http://localhost:3000/students -H "Content-Type: application/json" -d '{"name":"Rahul","rollNo":101,"branch":"CSE","marks":85}'
curl -X PUT http://localhost:3000/students/<id> -H "Content-Type: application/json" -d '{"marks":90}'
curl -X DELETE http://localhost:3000/students/<id>
```

**Theory**
- **MongoDB:** a NoSQL database that stores data as documents (JSON like) inside collections.
- **Mongoose:** an ODM (Object Data Modeling) library. A **Schema** defines fields and types; a **Model** (`Student`) is used to run queries.
- **CRUD:** Create (`create`), Read (`find`), Update (`findByIdAndUpdate`), Delete (`findByIdAndDelete`).
- `{ new: true }` returns the updated document instead of the old one.
- **Redirect:** `res.redirect('/students')` sends status 302 and the browser goes to the new URL.
- **Callbacks:** each DB function takes a callback `(err, data)`. Mongoose returns promises, so we call the callback inside `.then()` and `.catch()`.
- **events module:** `studentEvents.emit('studentCreated', student)` after saving; the listener logs a message.
- **Blocking vs non-blocking:** `readFileSync` waits, `readFile` does not wait (callback runs later).
- `_id` is the unique id MongoDB gives to every document.

## Viva Questions
1. What are semantic tags? Why use them?
2. Difference between `<section>` and `<article>`.
3. What is MongoDB? How is it different from SQL databases?
4. What is Mongoose? What is a Schema and a Model?
5. What is CRUD? Which Mongoose methods did you use?
6. How do you connect MongoDB with Node?
7. What is `res.redirect()`? What status code does it use?
8. What is EventEmitter used for here?
9. What is `_id` in MongoDB?
10. What does `{ new: true }` do?
11. Difference between PUT and PATCH.
12. What is MERN stack?
