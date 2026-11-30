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

## Viva Questions
1. How is the progress bar made in CSS?
2. How do you make an image circular?
3. What is the difference between `var`, `let` and `const`?
4. What is an arrow function? How is `this` different in it?
5. Why are class methods written as arrow functions here?
6. What is state? Where is it kept in this quiz?
7. What is conditional rendering?
8. How does QuestionCard tell QuizController which option was clicked?
9. Why is Result called a stateless component?
10. What happens when `setState` is called?
