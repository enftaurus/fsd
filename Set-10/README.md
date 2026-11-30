# Set 10

## Question 1 - Absolute, Relative and Root-Relative URLs

**Run:** open the `question-1` folder itself in VS Code and use Live Server (or run `npx serve question-1`), so that `/` means the question-1 folder and the root-relative link works.
Opening the file directly also works for absolute and relative links.

**Theory**
- **Absolute URL:** full address with protocol and domain - `https://www.google.com/search`. Used for links to other websites.
- **Relative URL:** path from the current file's folder - `pages/about.html`, `../index.html` (`..` = one folder up, `.` = same folder).
- **Root-relative URL:** starts with `/` - `/pages/contact.html`. Path starts from the website root, whatever the current folder is.
- Relative links keep working if the whole site is moved to another domain. Absolute links are needed for external sites.
- When a file is opened with `file://`, `/` means the root of the hard disk, so root-relative links need a web server.

## Question 2 - Max and Min in an Array

**Run:** `node question-2/script.js`

**Theory**
- Start with `max = min = arr[0]`, loop through the array and update when a bigger / smaller value is found. Time complexity O(n).
- Shortcut: `Math.max(...arr)` and `Math.min(...arr)` - the spread operator `...` passes array items as separate arguments.

## Viva Questions
1. What is an absolute URL? Give an example.
2. What is a relative URL? What does `../` mean?
3. What is a root-relative URL?
4. Which type is better for internal links and why?
5. Why does a root-relative link not work when opening the file directly?
6. What is the `target="_blank"` attribute?
7. How do you find max without a loop?
8. What does the spread operator do?
9. What is the time complexity of finding max in an array?
