# Set 9

## Question 1 - Semantic HTML5 Layout

**Run:** open `question-1/index.html` in a browser.

**Theory**

| Tag | Meaning |
|-----|---------|
| `<header>` | top part of the page / section (logo, title) |
| `<nav>` | navigation links |
| `<main>` | main content, only one per page |
| `<article>` | independent content (news post, blog post) |
| `<aside>` | side content (notice board, ads, related links) |
| `<footer>` | bottom part (copyright, contact) |

- Non-semantic tags like `<div>` and `<span>` say nothing about their content.
- Flexbox is used to place `main` and `aside` side by side (`flex: 3` and `flex: 1`).

## Question 2 - Count Words in a String

**Run:** `node question-2/script.js` or open `question-2/index.html`.

**Theory**
- `trim()` removes spaces at the start and end.
- `split(/\s+/)` splits the string at one or more spaces (regular expression), so extra spaces are not counted as words.
- `length` of the resulting array = number of words. Empty string returns 0.

## Viva Questions
1. What is semantic HTML?
2. Difference between `<div>` and `<section>`.
3. When do you use `<aside>`?
4. How many `<main>` tags can a page have?
5. What does `trim()` do?
6. What does `split()` return?
7. What is `\s+` in a regular expression?
8. How will you count characters instead of words?
