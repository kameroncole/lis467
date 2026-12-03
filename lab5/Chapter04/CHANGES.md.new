# Chapter 4 change log

Working copy: `Part3/` (served with `php -S localhost:8001` from that folder). `Start Of Chapter/` is untouched; `End Of Chapter/` is now empty (its contents were moved to `Part3/`).

## 2026-10-15

### Background: why the band was red

- `#HomeSection { background: #e74c3c; color: white; }` is part of the chapter's original CSS. It is a flat red unrelated to the header image's blue/green gradient.
- In the original code the red was almost never seen. The image is `width: 100%` and fills the jumbotron, and the heading was `position: absolute` on top of the image, so the image covered the red.
- Once the heading moved into normal flow above the image (change 1), a red band appeared above the image behind the heading. That is where the clash with the image came from.

### Changes

1. **Fix heading overlapping the image text**
   - `CSS/index.css`: removed the `.jumbotronTextOnImages` rule (`position: absolute; width: 100%`).
   - `index.php`: removed the `jumbotronTextOnImages` class from the `<h1 id="JumbotronHeading">`.
   - `CSS/index.css`: `#JumbotronHeading` changed from `margin-top: 20%` to `margin: 1rem 0`.
   - Result: heading sits in normal flow above the image instead of overlaying it.
   - Side effect: the heading's top margin collapsed through the padding-less jumbotron, leaving a 16px white bar between the navbar and the band (jumbotron top 72px, navbar bottom 56px). The original code had no such bar.

2. **Fix the white bar and recolor the heading band**
   - `CSS/index.css`: `#JumbotronHeading` changed from `margin: 1rem 0` to `padding: 1rem 0 0` (padding does not collapse, so the band starts right under the navbar).
   - `CSS/index.css`: `#HomeSection` changed from `background: #e74c3c; color: white` to `background: #fff59d; color: #003a5d`. The pale yellow was picked by eye to match the yellow squares in the image, and the dark blue to match the image's dark-blue left edge. Neither was sampled from the image's pixels.

3. **Temporary revert to take comparison screenshots**
   - `Part3/` was set back to the original code, then to change 1 only. Screenshots: `/tmp/part3_1_original_overlap.png` and `/tmp/part3_2_heading_fixed_white_bar.png`.
   - The version with changes 1 and 2 is saved in `/tmp/part3_modified/` (`index.php`, `index.css`).
   - Current state of `Part3/`: change 1 applied, change 2 not applied.

### Other notes

- The navbar "Link" item (`href="#tt"`) is a deliberate placeholder in the chapter. Clicking it logs a console error from `JS/index.js` because no `#tt` element exists. Not a bug.
