# Common Viva Questions (short answers)

## HTML
- **What is HTML?** HyperText Markup Language - the structure of a web page.
- **What is HTML5?** Latest version; adds semantic tags, audio/video, new input types, local storage.
- **Semantic tags?** Tags that describe meaning: header, nav, main, article, section, aside, footer.
- **Block vs inline?** Block takes full width and starts on a new line (div, p, h1). Inline takes only needed width (span, a, img).
- **`id` vs `class`?** id is unique on a page, class can be used on many elements.
- **What is `<!DOCTYPE html>`?** Tells the browser this is an HTML5 document.
- **What is the `alt` attribute?** Text shown if the image fails; used by screen readers.

## CSS
- **Ways to add CSS?** Inline, internal (`<style>`), external (`.css` file).
- **Box model?** content + padding + border + margin.
- **Specificity order?** inline > id > class/pseudo class > element.
- **Flexbox vs Grid?** Flexbox is one direction (row or column). Grid is two directions (rows and columns).
- **position values?** static, relative, absolute, fixed, sticky.
- **Pseudo class vs pseudo element?** `:hover` (state) vs `::before` (part of element).
- **`em` vs `rem` vs `px`?** px fixed; em relative to parent font size; rem relative to root font size.

## JavaScript
- **var / let / const?** var is function scoped and can be redeclared; let and const are block scoped; const cannot be reassigned.
- **`==` vs `===`?** `==` compares after type conversion, `===` compares value and type.
- **Data types?** string, number, boolean, undefined, null, bigint, symbol, object.
- **Arrow function?** Short syntax, no own `this`.
- **Template literal?** String in backticks with `${}`.
- **Destructuring?** `const { a, b } = obj`, `const [x, y] = arr`.
- **Spread / rest?** `...` spreads items out / collects remaining items.
- **Callback?** Function passed to another function to run later.
- **Promise?** Object for a future value - pending, fulfilled, rejected. `async/await` is cleaner syntax for promises.
- **Hoisting?** Declarations move to the top of their scope before code runs.
- **Closure?** An inner function remembers variables of its outer function.
- **DOM?** Document Object Model - tree of the page that JS can read and change.
- **Event bubbling?** Event goes from the clicked element up to its parents.

## React
- **What is React?** A JS library by Facebook (Meta) for building UIs with components.
- **Virtual DOM?** A copy of the DOM in memory. React compares old and new (diffing) and updates only the changed parts.
- **JSX?** HTML-like syntax in JS, converted to `React.createElement`.
- **Component?** Reusable piece of UI. Functional or class.
- **Props vs State?** Props come from the parent and are read-only. State is owned by the component and can change.
- **Hooks?** Functions like `useState`, `useEffect` that give state and lifecycle features to functional components.
- **Lifecycle methods (class)?** `componentDidMount`, `componentDidUpdate`, `componentWillUnmount`.
- **key prop?** Unique id for list items so React can update lists correctly.
- **Controlled component?** Form input whose value is controlled by state.
- **Vite?** Fast dev server and build tool. `npm run dev` starts it.

## Node.js and Express
- **What is Node.js?** A runtime to run JavaScript outside the browser, built on Chrome's V8 engine.
- **Why is Node fast?** Single threaded, event driven, non-blocking I/O.
- **Event loop?** Keeps checking the callback queue and runs callbacks when the call stack is empty.
- **Core modules?** http, fs, url, path, events, os.
- **`require` vs `import`?** CommonJS vs ES Modules.
- **npm?** Node Package Manager. `package.json` lists the project's details, scripts and dependencies.
- **dependencies vs devDependencies?** Needed to run the app vs needed only while developing (e.g. nodemon).
- **nodemon?** Restarts the server automatically when files change.
- **Express?** A minimal web framework for Node - routing and middleware.
- **Middleware?** A function `(req, res, next)` that runs between the request and the response.
- **`req.params` / `req.query` / `req.body`?** `/users/:id` / `?name=x` / data sent in POST/PUT body.
- **REST?** Architecture style using HTTP methods on resources. Stateless.
- **HTTP methods?** GET (read), POST (create), PUT (update/replace), PATCH (partial update), DELETE (remove).
- **Status codes?** 200 OK, 201 Created, 301/302 Redirect, 400 Bad Request, 401 Unauthorized, 404 Not Found, 500 Server Error.
- **CORS?** Browser rule that blocks requests to another origin unless the server allows it.

## MongoDB
- **What is MongoDB?** NoSQL document database. Data is stored as BSON documents in collections.
- **SQL vs NoSQL?** Tables with fixed schema vs flexible documents.
- **Mongoose?** ODM for MongoDB - schema, model, validation.
- **What is `_id`?** Unique ObjectId given to every document.
