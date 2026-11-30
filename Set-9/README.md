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

## Viva Questions and Answers

**1. What is semantic HTML?**
Using tags that describe the meaning of the content (header, nav, main, article, aside, footer) instead of only div. Good for SEO, accessibility and readability.

**2. Difference between `<div>` and `<section>`.**
`<div>` is a general container with no meaning, used for styling/layout. `<section>` is a meaningful group of related content, usually with a heading.

**3. When do you use `<aside>`?**
For content related to the main content but separate from it: sidebars, notice boards, ads, related links.

**4. How many `<main>` tags can a page have?**
Only one visible `<main>` per page. It holds the main unique content.

**5. What does `trim()` do?**
Removes spaces (and tabs/newlines) from the start and end of a string. `'  hi  '.trim()` gives `'hi'`.

**6. What does `split()` return?**
An array of parts of the string, split at the given separator. `'a b c'.split(' ')` gives `['a','b','c']`.

**7. What is `\s+` in a regular expression?**
`\s` matches any whitespace character (space, tab, newline). `+` means one or more. So multiple spaces are treated as one separator.

**8. How will you count characters instead of words?**
`str.length` counts all characters. Without spaces: `str.replace(/\s/g, '').length`.
