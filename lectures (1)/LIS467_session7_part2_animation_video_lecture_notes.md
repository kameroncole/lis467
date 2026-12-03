# LIS 467 — Session 7, Part 2: Incorporating Animation and Video

**Course:** LIS 467 — Web Development & Information Architecture
**Topic:** Embedding video (YouTube iframe, HTML5 `<video>`), CSS3 transitions and animations, SVG, the canvas element, and WebGL
**Source:** Panopto lecture transcript — "Session 7 Part 2 Incorporating animation and video"

---

## 1. Embedding Video

### 1.1 YouTube videos
Embed with the `<iframe>` tag, specifying **width**, **height**, and the **`src`** (the YouTube embed URL).

### 1.2 HTML5 native `<video>` element
- Before HTML5 there was **no standard way** to show video; pages relied on plug-ins such as **Flash**, which is **no longer recommended**.
- The `<video>` element is now the **standard**.

```html
<video width="320" height="240" controls>
  <source src="movie.mp4" type="video/mp4">
  <source src="movie.ogg" type="video/ogg">
  Your browser does not support the video tag.
</video>
```

Key points:

- **`width` / `height`** — always include them so the page does not flicker/reflow while the video loads.
- **`controls`** — adds play, pause, volume (and related) controls.
- **`<source>`** — lists one or more video files; the browser **tries them in order** and plays the first format it supports.
- The text inside the tag is **fallback content** for browsers that do not support `<video>`.
- **`autoplay`** — starts playback as soon as the page loads (no controls needed).
- The video file must be **uploaded to your server** or linked from another host.
- **MP4 is the most widely supported** format across browsers (Chrome, Edge/Internet Explorer, Firefox, Safari, Opera). Specify the **media type** (MIME type) in each `<source>`.

### 1.3 Controlling video with JavaScript
HTML defines the **content**, CSS defines **styling, positioning, and layout**, and **JavaScript adds behavior** (something happens when you click). In the W3Schools example, buttons make the video bigger or smaller and play/pause it. The `<video>` has an **`id`** (e.g., `video1`) that the script uses to find it; the code lives inside `<script>` tags as functions.

## 2. CSS3 Transitions

A **transition** smoothly changes a property value over a given **duration** instead of a sudden jump. Supported in current browsers.

You must specify:

1. **Which CSS property** gets the effect (e.g., `width`)
2. **How long** the effect lasts (e.g., `2s`)

```css
div {
  width: 100px;
  height: 100px;
  background: red;
  transition: width 2s;
}
div:hover {
  width: 300px;
}
```

- The effect **starts when the property value changes** (here, on mouse hover).
- You can transition **multiple properties** with different durations, e.g., `transition: width 2s, height 4s;` — width and height then grow at different speeds.
- Other settings control the **speed curve** of the transition.
- **`transform`** (e.g., `rotate(180deg)`) can be combined with a transition so the element rotates as it changes.
- Practice by editing examples in the W3Schools "Try it" editor.

## 3. CSS3 Animations

CSS animations let elements change gradually from one style to another **without JavaScript or Flash**.

### 3.1 `@keyframes`
- Define the animation with the **`@keyframes`** rule and **name** it.
- Inside, specify styles `from` → `to` (or at **percentages**); the browser animates gradually between them.
- Then **bind** the animation to an element.

```css
div {
  width: 100px;
  height: 100px;
  background-color: red;
  animation-name: example;
  animation-duration: 4s;
}
@keyframes example {
  from { background-color: red; }
  to   { background-color: yellow; }
}
```

- **`animation-duration` is essential.** If omitted the default is **0s**, so **no animation occurs**.
- Older browsers needed vendor prefixes (e.g., `-webkit-`); modern browsers use the simple form.

### 3.2 Percentage keyframes
Example over 4 seconds: `0%` red → `25%` yellow → `50%` blue → `100%` green. Changing the percentages changes *when* each change occurs.

### 3.3 Other animation properties

| Property | Purpose |
|---|---|
| `animation-delay` | Wait before starting (e.g., 2s) |
| `animation-iteration-count` | How many times to run (e.g., 3, or `infinite`) |
| `animation-direction` | Order of playback: `normal`, `reverse`, `alternate`… |
| `animation-duration` | Time to complete one cycle (required) |

Animating **position** (`left`, `top`) along with color makes the element visibly **move** across the page.

## 4. SVG — Scalable Vector Graphics

- **XML-based vector image format** for 2D graphics, with support for **interactivity and animation**.
- An **open standard** developed by the **W3C** since **1999**.
- Used because CSS and JavaScript are powerful for animation but lack **basic drawing facilities**; SVG has its own drawing and animation tags.
- Written inside an `<svg>` tag in HTML. Example: a `<circle>` with `cx`, `cy`, `r`, `stroke="green"`, `stroke-width="4"`, `fill="yellow"`.
- Other shapes: **rectangle, ellipse, line, polygon**, plus **gradients** (e.g., yellow to red) and **animated** elements (shapes that change color, move, rotate, or scale).
- Vectors **scale without loss of quality**. Fallback text is shown for browsers that do not support SVG.
- Tip: you do not need to memorize this — **find code that gives the effect you want and adapt it**.

## 5. HTML5 `<canvas>`

- A **container** for graphics — a blank sheet of paper. The tag only creates the surface (with `width` and `height`).
- You must use a **script (JavaScript)** to draw on it (rectangles, gradients, text, images).
- Canvas drawings can be **animated**, made interactive, and used for **games**.

## 6. WebGL

- **Web Graphics Library**: a JavaScript API for rendering **interactive 2D and 3D graphics** in any compatible browser **without plug-ins**.
- Far more powerful than the earlier techniques. Demos shown: an **interactive aquarium** (adjustable number of fish, changeable view), and image filters (color negative, night-vision effect).
- Plenty of WebGL code is available online.

## 7. Inspiration

A "best animated websites" showcase gallery (CSS animation sites) demonstrates real-world use, for example sites with animated stories about **endangered species**. Search for example code matching what you want to include in your own pages.

## 8. Summary

| Need | Technique |
|---|---|
| Embed hosted video | `<iframe>` |
| Self-hosted video | `<video>` + `<source>` |
| Simple state change effect | CSS **transition** |
| Multi-step motion/color | CSS **@keyframes animation** |
| Resolution-independent drawings | **SVG** |
| Scripted drawing surface | **`<canvas>`** |
| Rich 3D/interactive graphics | **WebGL** |

## 9. Study Checklist

- [ ] Embed a YouTube video and an HTML5 video with fallback sources.
- [ ] Write a hover transition with `transition: property duration`.
- [ ] Write a `@keyframes` animation with percentages and bind it with `animation-duration`.
- [ ] Draw a circle and rectangle in SVG.
- [ ] Explain why canvas requires JavaScript.
