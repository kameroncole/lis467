# CSS3 Lab Project Log

Directory: `lis467/lab5/css3lab`

## 2026-10-14

1. Created default `index.html` (unordered list `.cards` with three items, linked to `styles.css`).
2. Corrected `index.html` to HTML5: added `lang="en"`, `<meta charset="utf-8">`, viewport meta, `<title>`, and removed redundant `type="text/css"` on the stylesheet link.
3. Installed the W3C Nu HTML Checker via `brew install vnu` (uses Java 22). Run with `vnu index.html`; add `--also-check-css` for CSS.
4. Ran `vnu` on `index.html`: no errors or warnings.
5. Created default `css3.css` (`.cards` flex layout with 24px gap; `.cards li` with padding, border, 12px radius). User is now editing it.
6. Changed `index.html` to link `css3.css` instead of `styles.css`.
7. Ran `vnu --also-check-css index.html css3.css`: no errors or warnings.
8. Started live-reload server: `npx live-server --port=5500 --no-browser lis467/lab5/css3lab`. View at http://127.0.0.1:5500/index.html; the page reloads on save of `index.html` or `css3.css`.
9. Downloaded two stock images from Wikimedia Commons (960px wide) into `images/`:
   - `images/boykin-spaniel.jpg`: "Boykin spaniel.jpg" by Flatscaster, public domain. https://commons.wikimedia.org/wiki/File:Boykin_spaniel.jpg
   - `images/maine-coon.jpg`: "Maine Coon Meowing.jpg" by Nortlio, CC BY-SA 4.0 (credit required). https://commons.wikimedia.org/wiki/File:Maine_Coon_Meowing.jpg
10. Added to `index.html`: an `<h1>`, then two `<section class="float-layout">` blocks. The dog image uses the existing `.left-column` rule (float left, 60%) and the cat image uses `.right-column` (float right, 35%); each has a heading and three paragraphs that wrap around the image. The `.float-layout::after` clearfix keeps the second section below the first. The Maine Coon credit line is included.
11. Appended to `css3.css`: `.float-layout img { height: auto; }`, `img.left-column` (right/bottom margin) and `img.right-column` (left/bottom margin).
12. `vnu --also-check-css index.html css3.css`: no errors or warnings.
13. Made the images smaller in `css3.css`: `img.left-column` and `img.right-column` now use `width: 20%; max-width: 200px;` (overriding the 60%/35% column widths for images only). The paragraphs now wrap around the smaller images and flow underneath them. `vnu` reports no errors or warnings.
14. Added a "Sort the cards" board to `index.html`: a pool of 9 draggable cards (`<ul class="cards pool dropzone">`) and three category boxes (`.box`): Boykin, Maine Coon, Commonalities, each containing an empty `.dropzone` list.
15. Added `sort.js` (loaded at the end of `<body>`): native HTML5 drag and drop moves cards between the pool and the boxes; dropping on a card inserts before it, so cards can be reordered within a box.
16. Added to `css3.css`: `.board`, `.pool`, `.boxes` (flex row), `.box`, `.box .cards`, draggable cursor, `.dropzone.over`, `.dragging`.
17. `.box` uses `position: relative` (not `fixed`): it stays in the normal flow and the float clearfix, it is the positioning context for child elements, and with `z-index: 1` it can still be offset (`top`/`left`) to overlap and hide the images and text. `fixed` would pin the boxes to the viewport and permanently cover the content while scrolling, and break on small screens.
18. `vnu --also-check-css index.html css3.css`: no errors or warnings. Drag and drop verified with synthetic drag events in the preview browser.
19. Fixed card height inside boxes: `.cards li { flex: 1 1 200px }` made each card 200px tall in the column-direction box lists, so added `.box .cards li { flex: 0 0 auto; }` to `css3.css`.

## Why these CSS properties were used

20. `.box .cards { flex-direction: column; }`: the global `.cards` rule lays items out in a row. Inside a category box, cards should stack vertically, one under another, so the order users sort them into reads top to bottom. The box is also narrow (a third of the width), so a row would squeeze the cards.
21. `.box { z-index: 1; }`: `z-index` only takes effect on positioned elements, and `.box` is `position: relative`, so it creates a stacking layer above normal-flow content. If a box is later offset with `top`/`left` to overlap the images or text, it will be drawn on top of them instead of behind. The floated images and paragraphs have no z-index, so they sit below it.
22. `.box { flex: 1 1 0; }`: shorthand for `flex-grow: 1; flex-shrink: 1; flex-basis: 0`. With a basis of 0, free space is shared equally, so Boykin, Maine Coon and Commonalities are always the same width, whatever their cards say. A content-based basis (`auto`, or the `200px` used on `.cards li`) would make a box with longer card text wider than the others.
23. `.boxes { display: flex; }`: puts the three boxes side by side in one row (as the page's `.cards` rule does for cards). Used instead of floats because the `.left-column` and `.right-column` floats are reserved for the images and text, and flex needs no clearfix.
24. `.boxes { align-items: flex-start; }`: by default flex items stretch to the tallest box, so all three boxes would grow whenever one collects many cards. `flex-start` aligns them to the top and lets each box be only as tall as its own cards.
25. `.pool { flex-wrap: wrap; }`: `.cards` is `display: flex` with no wrapping, so nine cards with a 200px basis would be squeezed into one row (or overflow). Wrapping lets the unsorted cards flow onto multiple lines as the window narrows.
26. Restored the board/box rules in `css3.css` (steps 16 and 19) after a stale vim buffer overwrote them. `vnu`: no errors or warnings. The server copy of `css3.css` needs to be re-uploaded.
