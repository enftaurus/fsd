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

## Viva Questions and Answers

**1. How do you add an element to the DOM using JavaScript?**
Create it with `document.createElement('li')`, set its content, then add it with `parent.appendChild(li)`.

**2. How do you remove an element?**
`element.remove()` or `parent.removeChild(element)`.

**3. What is `classList.toggle`?**
Adds the class if it is not there, removes it if it is. Used to mark a task done/undone.

**4. What is the difference between props and state?**
Props come from the parent and are read-only. State belongs to the component and changes with setState. Here question data is a prop; current/score/selected are state.

**5. Which component holds the state in the quiz? Why?**
QuizController. It controls the whole quiz flow and passes the needed data down to QuestionCard and Result.

**6. How is the score updated?**
On Next, if `selected === questions[current].answer`, score is increased by 1 using `setState`.

**7. Why is `setState` used instead of `this.state.score = ...`?**
Direct assignment does not re-render. setState updates state and tells React to re-render the UI.

**8. What are arrow functions? Why use them for class methods?**
Short syntax functions without their own `this`. As class methods they keep `this` pointing to the component, so no `.bind(this)` is needed.

**9. What is conditional rendering?**
Showing different JSX based on a condition: `if (finished) return <Result />`.

**10. What are the lifecycle methods of a class component?**
Mounting: constructor, render, componentDidMount. Updating: render, componentDidUpdate. Unmounting: componentWillUnmount.
