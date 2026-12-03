# Lab 8: Working with the DOM, a PHP Form Handler, and a Little Red Devil

**Course:** LIS 467, Simmons University, Fall 2026
**Files:** `dom-tutorial.html`, `action_page.php`, `red-devil.png`
**Live URL:** http://web.simmons.edu/~colek/lab8/dom-tutorial.html

This lab uses JavaScript to change a page through the Document Object Model (DOM), checks a form before it is sent, and hands the form to a PHP script on the server.

## 1. The starting page

A heading with the id `id1`, four buttons, a name form, and a "Catch Me" button above a yellow box.

![The dom-tutorial page on load](screenshots/01-page.png)

## 2. Changing styles with the DOM

Each button finds the heading with `document.getElementById('id1')` and changes its `style`.

```html
<button type="button"
  onclick="document.getElementById('id1').style.color = 'red'">Red Me!</button>
<input type="button" value="Hide text"
  onclick="document.getElementById('id1').style.visibility='hidden'">
<input type="button" value="Show text"
  onclick="document.getElementById('id1').style.visibility='visible'">
```

**Red Me!** sets the heading colour to red:

![Heading turned red](screenshots/02-red-heading.png)

**Hide text** sets `visibility` to `hidden` (the space stays, the text disappears). **Show text** brings it back:

![Heading hidden](screenshots/03-hidden.png)

## 3. Validating the form in JavaScript

The form calls `validateForm()` when it is submitted. If the name field is empty, the function shows an alert and returns `false`, which cancels the submit, so nothing is sent to the server.

```html
<form name="myForm" action="/action_page.php"
      onsubmit="return validateForm()" method="post">
  Name: <input type="text" name="fname">
  <input type="submit" value="Submit">
</form>
```

```javascript
function validateForm() {
  let x = document.forms["myForm"]["fname"].value;
  if (x == "") {
    alert("Name must be filled out");
    return false;
  }
  return true;
}
```

Leaving the name blank and pressing Submit shows the alert **"Name must be filled out"** and the page stays where it is.

**Bug I hit:** my first version had a function called `myFunction()`, but the form called `validateForm()`. The browser reported `validateForm is not defined`, so the form was submitted anyway and PHP printed "Hello, " with no name. Making the function name match the `onsubmit` call fixed it.

## 4. Handling the form with PHP

When a name is entered, the form POSTs it to `action_page.php`, which echoes it back. `htmlspecialchars()` escapes any HTML a user might type.

```php
<?php
echo "Hello, " . htmlspecialchars($_POST["fname"] ?? "");
?>
```

Typing "Kameron" and pressing Submit gives:

![PHP response](screenshots/06-php-result.png)

PHP code only runs when a web server processes it. Opening the page with `file://` does not work, so I tested locally with PHP's built-in server (`php -S localhost:8000`) and then uploaded the files to the Simmons server.

## 5. Moving an image (a free public-domain devil)

The "Catch Me" button runs `myMove()`, which uses `setInterval` to change the `top` and `left` of the element `#animate` by 1 px every 5 ms, so it slides diagonally across the yellow `#container`. In the standard W3Schools example `#animate` is a red square. Here it is an `<img>` of a tiny red devil.

```html
<div id="container">
  <img id="animate" src="red-devil.png" alt="Tiny red devil">
</div>
```

```javascript
function myMove() {
  let id = null;
  const elem = document.getElementById("animate");
  let pos = 0;
  clearInterval(id);
  id = setInterval(frame, 5);
  function frame() {
    if (pos == 350) {
      clearInterval(id);
    } else {
      pos++;
      elem.style.top = pos + "px";
      elem.style.left = pos + "px";
    }
  }
}
```

Part-way across:

![Devil mid-animation](screenshots/04-devil-moving.png)

At the bottom-right corner, where it stops after 350 steps:

![Devil at the end](screenshots/05-devil-end.png)

**Image credit:** "Devil cartoon charactor.png" from Wikimedia Commons, marked public domain: https://commons.wikimedia.org/wiki/File:Devil_cartoon_charactor.png

## What I learned

- `document.getElementById()` plus `.style` is enough to change what a page looks like.
- `onsubmit="return ..."` lets JavaScript stop a form from being sent.
- A form's `action` points to a server-side script, and PHP reads the fields from `$_POST`.
- Function names in HTML attributes must match the JavaScript exactly.
- Timers (`setInterval`) drive animation by changing CSS positions a little at a time.
