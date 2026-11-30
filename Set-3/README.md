# Set 3

## Question 1 - Resume Webpage

**Run:** open `question-1/index.html` in a browser.

**Theory**
- Profile picture made round with `border-radius: 50%`.
- Flexbox (`display: flex`) puts the photo and name side by side.
- Progress bar = an outer `div` (grey background) and an inner `div` whose `width` is the skill percentage.
- Sections are separated by headings with a bottom border.
- `list-style: none` removes bullets from the contact list.

## Question 2 - Online Quiz (React)

**Run:**
```
cd question-2
npm install
npm run dev
```
Open http://localhost:5173

**Files**
- `questions.js` - array of question objects.
- `components/QuizController.jsx` - class component. State: `current`, `score`, `selected`, `finished`.
- `components/QuestionCard.jsx` - functional component. Gets question data through props.
- `components/Result.jsx` - stateless component, shows the final score.

**Theory**
- **Arrow functions:** short function syntax `(a) => a + 1`. They do not have their own `this`, so class methods written as arrow functions keep `this` of the class.
- **const / let:** `const` cannot be reassigned, `let` can. Both are block scoped (unlike `var`).
- **Template literals:** `` `Question ${current + 1} of ${questions.length}` ``.
- **State flow:** user clicks an option -> `selected` is saved -> Next checks the answer, updates `score` and moves `current` forward -> after the last question `finished` becomes true and `Result` is shown.
- **Conditional rendering:** `if (finished) return <Result />`.
- **Props down, events up:** QuestionCard gets data and an `onSelect` function from QuizController.

## Viva Questions and Answers

**1. How is the progress bar made in CSS?**
An outer div with a grey background and fixed height, and an inner div with a colored background whose `width` equals the skill percentage (e.g. `width: 80%`).

**2. How do you make an image circular?**
Give it equal width and height and `border-radius: 50%`.

**3. What is the difference between `var`, `let` and `const`?**
`var` is function scoped, can be redeclared and is hoisted with value undefined. `let` and `const` are block scoped. `let` can be reassigned, `const` cannot.

**4. What is an arrow function? How is `this` different in it?**
Short function syntax: `const add = (a, b) => a + b`. It does not have its own `this`; it uses `this` from the surrounding code.

**5. Why are class methods written as arrow functions here?**
When a method is passed as an event handler, a normal function loses `this`. An arrow function keeps `this` pointing to the class, so `this.setState` works without `.bind(this)`.

**6. What is state? Where is it kept in this quiz?**
State is data that changes over time and updates the UI. In the quiz it is kept in QuizController: current question, score, selected option and finished.

**7. What is conditional rendering?**
Showing different UI based on a condition, using `if`, ternary `? :` or `&&`. Here: if `finished` is true, show Result, else show QuestionCard.

**8. How does QuestionCard tell QuizController which option was clicked?**
QuizController passes `onSelect={this.selectOption}` as a prop. QuestionCard calls `onSelect(option)` on click, which updates `selected` in the controller's state.

**9. Why is Result called a stateless component?**
It has no state; it only gets score and total through props and displays them.

**10. What happens when `setState` is called?**
React updates the state (it may batch updates and do it asynchronously), then calls `render()` again and updates the changed parts of the page.
