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

## Viva Questions and Answers

**1. What are semantic tags? Why use them?**
Tags whose name tells the meaning of the content: header, nav, main, section, article, aside, footer. They help SEO, screen readers (accessibility) and make code easy to read.

**2. Difference between `<section>` and `<article>`.**
`<section>` is a thematic group of content in a page (About, Contact). `<article>` is independent content that makes sense on its own (blog post, project card).

**3. What is MongoDB? How is it different from SQL databases?**
MongoDB is a NoSQL document database. Data is stored as JSON-like documents in collections, with a flexible schema. SQL databases store data in tables with fixed rows and columns and use SQL queries and joins.

**4. What is Mongoose? What is a Schema and a Model?**
Mongoose is an ODM library to work with MongoDB in Node. Schema defines the structure (fields, types, required). Model is created from the schema and is used to query the collection (`Student.find()`).

**5. What is CRUD? Which Mongoose methods did you use?**
Create, Read, Update, Delete. Used `Student.create()`, `Student.find()`, `Student.findByIdAndUpdate()`, `Student.findByIdAndDelete()`.

**6. How do you connect MongoDB with Node?**
`mongoose.connect('mongodb://127.0.0.1:27017/studentdb')` - it returns a promise; `.then()` for success, `.catch()` for error.

**7. What is `res.redirect()`? What status code does it use?**
It sends the browser to another URL. Default status is 302 (Found / temporary redirect). 301 is a permanent redirect.

**8. What is EventEmitter used for here?**
To fire a `studentCreated` event after a student is saved; the listener logs "Student Created". It separates the main work from side work like logging or emails.

**9. What is `_id` in MongoDB?**
A unique ObjectId that MongoDB adds automatically to every document. It works like a primary key.

**10. What does `{ new: true }` do?**
In `findByIdAndUpdate`, it returns the updated document. Without it, Mongoose returns the old document.

**11. Difference between PUT and PATCH.**
PUT replaces the whole resource. PATCH updates only the given fields. (In our code PUT updates given fields too, as Mongoose only changes what is sent.)

**12. What is MERN stack?**
MongoDB (database), Express (backend framework), React (frontend), Node.js (runtime). All use JavaScript.
