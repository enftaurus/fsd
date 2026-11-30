# Set 12

## Question 1 - To-Do List

**Run:** open `question-1/index.html` in a browser.

**Theory**
- `document.createElement('li')` makes a new list item; `appendChild` adds it to the list.
- `li.remove()` deletes the task.
- Clicking a task toggles the `done` class (`classList.toggle`) which strikes it through.
- `keypress` event lets the user add a task with the Enter key.
- `trim()` stops empty tasks from being added.

## Question 2 - Online Quiz (React, props + state)

Same app as Set 3 Question 2. See [Set-3/README.md](../Set-3/README.md) for more theory.

**Run:**
```
cd question-2
npm install
npm run dev
```
Open http://localhost:5173

**Props:** QuizController sends the current question to QuestionCard:
`<QuestionCard data={questions[current]} selected={selected} onSelect={this.selectOption} />`

**State (in QuizController):**
- `current` - index of current question
- `score` - number of correct answers
- `selected` - option chosen by the user
- `finished` - true after the last question

**ES6 used:** arrow functions (`selectOption = (option) => {...}`), `const`/`let`, template literals, destructuring.

## Viva Questions
1. How do you add an element to the DOM using JavaScript?
2. How do you remove an element?
3. What is `classList.toggle`?
4. What is the difference between props and state?
5. Which component holds the state in the quiz? Why?
6. How is the score updated?
7. Why is `setState` used instead of `this.state.score = ...`?
8. What are arrow functions? Why use them for class methods?
9. What is conditional rendering?
10. What are the lifecycle methods of a class component?
