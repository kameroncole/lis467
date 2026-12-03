# LIS 467 — Session 7, Part 3: JavaScript

**Course:** LIS 467 — Web Development & Information Architecture
**Topic:** Introduction to JavaScript — what it is, how to include it, variables, arrays, data types, loops, functions, and when to use it
**Source:** Panopto lecture transcript — "Session 7 Part 3 JavaScript"

---

## 1. Assignment Expectation

This week you start learning JavaScript. You are expected to **complete a JavaScript tutorial** from a source of your choice — **W3Schools, Codecademy, LinkedIn Learning (formerly Lynda.com)**, or a textbook — and then incorporate some basic JavaScript in your website.

## 2. What Is JavaScript?

- A **scripting language** that adds **dynamic behavior** to websites.
- Contains the basic elements of programming languages: **variables, logic/control (if statements), loops, and functions**.
- Division of labor:
  - **HTML** — structures the content for display in a browser
  - **CSS** — styles content and controls layout
  - **JavaScript** — adds dynamic behavior (changing content, changing attribute values, changing CSS styles, showing/hiding elements)
- **JavaScript is not Java.** Java is a high-level programming language; JavaScript is a scripting language used mostly for websites, originally developed by **Netscape**.
- Nearly every major website uses JavaScript (seen via **View Page Source** and searching for `<script>` on sites such as NBC, Rotten Tomatoes, and Disney).

## 3. How JavaScript Works in a Page

- Code goes inside **`<script>` tags** in the HTML file.
- Statements **end with a semicolon**.
- HTML-comment wrappers were once used to hide scripts from old browsers without JavaScript support.

```html
<!DOCTYPE html>
<html lang="en">
<head><title>JS test</title></head>
<body>
<script type="text/javascript">
  document.write("I'm loving it! 6-7");   // prints to the page
  alert("How about you?");                // pop-up
</script>
</body>
</html>
```

- `document.write(...)` prints text into the page; `alert(...)` shows a pop-up.
- `//` begins a **comment**.
- **Two ways to test:** (1) save as `.html` in a text editor (e.g., Notepad++) and open in a browser; (2) paste the JavaScript into the browser's **Developer Tools → Console** (Chrome: More tools → Developer tools).

## 4. Variables

A **variable** is a named **memory location** that stores a value. Declaring it reserves the location.

```javascript
var numberPatrons = 25;
var booksPerPatron = 3;
var totalBooks = numberPatrons * booksPerPatron;   // 75
document.write("Total number of books borrowed: " + totalBooks);
```

Points made:

- You can **declare** first (`var numberPatrons;` — a blank memory cell) and **assign** later (`numberPatrons = 25;`).
- Values can be **reassigned** (e.g., change 25 to 5).
- Good practice: don't hard-code values; use **user-supplied** values where possible.
- `totalBooks` is computed from the other two variables and printed: **75**.

## 5. Arrays

An **array** is a variable holding **multiple values** — like a **train with compartments**, each a memory cell with a numbered **index starting at 0**.

```javascript
var score = new Array();
score[0] = 35;
score[1] = 56;
score[2] = 10;
// or: var score = new Array(35, 56, 10);
var sum = score[0] + score[1] + score[2];   // 101
document.write(sum);
```

- Alternatively use separate variables (`a`, `b`, `c`), but arrays are better for **large numbers of values**.
- `score[0]` refers to the first compartment.

## 6. Other Basics (W3Schools Overview)

- **Data types:** numbers (integers), **strings**, **arrays** (e.g., car brands: Saab, Volvo, BMW), **dates**, **booleans**.
- **Loops:** `for` loop (repeat an action a set number of times, e.g., print a number five times) and `while` loop.
- **Functions:** reusable blocks of code.
- **Conditionals (`if`):** logic control.
- JavaScript can **change HTML content and attribute values**, **change CSS styles**, and **hide or show elements** (e.g., a "turn the light on/off" demo).

## 7. Best Practices

- You can put JavaScript directly in HTML, but it is **much better to put it in a separate `.js` file** and link it with `<script src="file.js"></script>`.
- You do **not** need to write all the code yourself. A few weeks is not enough to master the language; aim to learn enough to **find, understand, and modify** code online to fit your needs.

## 8. Use JavaScript Thoughtfully

Free code libraries offer fun effects such as **fireworks** or **snowfall** on a page. JavaScript can be used for amusement, but it is best used to **improve the user experience**. Ask: *Is this behavior necessary? Does it serve the user?* Add JavaScript **logically**, in service of user needs.

## 9. Study Checklist

- [ ] Complete one JavaScript tutorial (W3Schools, Codecademy, or LinkedIn Learning).
- [ ] Explain how JavaScript differs from Java, HTML, and CSS.
- [ ] Declare variables, do arithmetic, and print results.
- [ ] Create an array and sum its values (remember: index starts at 0).
- [ ] Link an external `.js` file.
- [ ] Test code in the browser console.
