# LIS 467 — Review of Session 6

**Course:** LIS 467 — Web Development & Information Architecture
**Topic:** Session 7 preview and recap of Session 6 — responsive web design (flexible grid layouts, flexible images, media queries) and CSS Flexbox
**Source:** Panopto lecture transcript — "Review of Session 6"

---

## 1. Preview of Session 7

This week's session covers:

- **Developing content** (content strategy)
- **Animation and video** on the web
- **JavaScript** programming basics
- **CSS Grid** (learned alongside this week's material)

## 2. Where You Should Be After Session 6

By now you should be comfortable with:

- Coding in **HTML5**
- **Basic styling and positioning with CSS3**
- **Responsive web design using media queries**
- The concepts of a **fluid grid**, **flexible images**, and **media queries**
- The **CSS Flexible Box (Flexbox)** layout module

## 3. Responsive Web Design

**Core idea:** rather than creating disconnected designs for each particular device, treat all devices and browsers as part of *one* experience. The size of the page canvas can grow or shrink on the fly, so users get a seamless experience on any screen.

Responsive design has three ingredients:

1. **Flexible grid-based layout**
2. **Flexible images and media**
3. **Media queries** (a module of the CSS3 specification)

### 3.1 Flexible (fluid) layout

- Every aspect of the grid — rows, columns, and modules — is sized as a **proportion of its containing element**, not in fixed pixels.
- In a basic example page with several mocked-up sections, widths are specified in **percentages** rather than pixels.
- Resizing the browser window gives a quick sense of how the design performs at different resolutions.

### 3.2 Flexible images

- Images are handled in CSS so they scale with their container.
- Sizes and margins are likewise expressed in **percentages**, not fixed units.

### 3.3 Media queries

A media query is a mechanism for applying CSS only when certain conditions are met.

- The first part of the query checks the **media type** (e.g., `screen`).
- The second part checks a **condition on size** — the width of the viewport, browser window, or device screen.
- Styles written **inside** the query apply only to screens matching the condition.
- Styles written **outside** the query apply to all (e.g., large) screens by default.
- A page can have several media queries targeting different screen-size ranges.

## 4. CSS Flexbox

- Flexbox lets you position elements inside a container flexibly.
- The container gets `display: flex`; the **child elements** inside it (e.g., divs) are then laid out as **flex items** within that container.
- It is a convenient way to arrange elements, particularly for responsive layouts.

## 5. Study Checklist

- [ ] Explain responsive web design in one sentence.
- [ ] Name the three ingredients of responsive design.
- [ ] Write a percentage-based layout and a `@media` query.
- [ ] Make a flex container with flex items.
