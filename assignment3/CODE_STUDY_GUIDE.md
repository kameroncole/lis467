---
title: "Museum of Science Educator Portal — Code and Design Study Guide"
---

# How to use this guide (START HERE)

You are probably feeling overwhelmed. That is normal. This guide has 11 parts covering Python, PHP, JavaScript, HTML, CSS, and architecture. **You do not need to understand everything on the first read.** Here is a path:

## First visit: Get the big picture (Part 1 only)
- Read Part 1 (The big picture) to understand data flow
- Skip everything else
- Expected time: 15 minutes
- Goal: Know what the site does and how it moves data

## Second visit: Learn the site structure (Parts 2–3)
- Skim Part 2 (the data pipeline—you do not need to run it)
- Read Part 3 (HTML), focusing on **3.2** (the head) and **3.3** (semantic elements)
- Expected time: 20 minutes
- Goal: Understand how pages are structured

## Third visit: Learn the CSS (Part 4)
- Read **4.1** (the `:root` and CSS variables) — this is the hardest concept, but worth understanding
- Read **4.3** (media queries) — do not skip the visual diagrams
- Expected time: 25 minutes
- Goal: Understand colors and responsive design

## Fourth visit: Learn the JavaScript (Part 5)
- Read **5.1** and **5.2** (carousel)—this is simpler than CSS
- Read **5.3** (search)—this is conceptually hard but the code is straightforward
- Expected time: 30 minutes
- Goal: Understand how the search works

## Fifth visit: Everything else (Parts 6–11)
- Part 6 (the server and PHP) — you can skim this
- Part 7 (following one search end to end) — read this once you understand Parts 3–5
- Parts 8–11 (design decisions, issues, glossary, self-test) — reference as needed
- Expected time: 30 minutes
- Goal: Fill in gaps and prepare for exams

**Total time:** About 2 hours spread across 5 days, not 2 hours in one sitting (which causes overwhelm).

**What to do if you feel stuck:**
1. Stop reading. Close the browser.
2. Come back tomorrow.
3. If a concept is still hard, search the glossary (Part 10) or ask the instructor.
4. **You will understand CSS and media queries better after you edit the code and test it in the browser.** Theory alone is not enough.

---

**Project:** Museum of Science (MOS) Boston educator portal — LIS 467 Assignment 3
**Company:** Agentic Curriculum Designers, Inc.
**Live site:** http://web.simmons.edu/~colek/
**Written:** 2026-11-04; **last updated:** 2026-11-18, from the code as it exists in `assignment3/webserver/`

This guide explains every piece of code in the site, why it is written the way it is, and what each language feature does, so you can study it and answer questions about it. Where I found a bug or weak spot while reading, it is listed honestly in Part 9.

# Part 1 — The big picture

## 1.1 What the site does

A visitor chooses an audience (Students, Parents or Educators), types a question into the "Ask LLM" box, and gets back:

1. a short AI-written answer, grounded only in the museum's own content;
2. exhibit and YES-unit cards in the left column;
3. standards and research-document links in the right sidebar.

## 1.1.5 Checkpoint: Do you understand Part 1?

After reading Part 1, you should be able to answer these questions. If not, re-read the section.

- [ ] **What does the site do?** (Hint: User picks audience → types question → gets answer + cards + links)
- [ ] **Why does the search run in the browser, not the server?** (Hint: Simmons server has PHP but no Node.js)
- [ ] **Why does the AI answer come from the server, not the browser?** (Hint: API key security)
- [ ] **What is a "hybrid" design?** (Hint: Browser decides *which*, server decides *what*)
- [ ] **What is the data flow?** Can you trace a question from the home page to the answer?

**If you answered yes to all 5:** Great! Move to Part 2.
**If you answered no to any:** Re-read that section and ask for clarification.

---

## 1.2 The three layers

| Layer | Files | Runs where | Job |
|---|---|---|---|
| **Pages and design** | `index.html`, `search-results.html`, `css/colors.css`, `css/layout.css` | Browser | Structure, look, responsive layout |
| **Behaviour** | `js/carousel.js`, `js/search.js` | Browser | Carousel, remembering the audience, running the search |
| **Server** | `ask.php` | Simmons Apache + PHP 8.4 | Holds the secret API key, calls Claude, returns JSON |
| **Data** | `data/index.json` (built offline) | Downloaded by the browser, also read by PHP | 206 documents, each with a 384-number embedding |

## 1.3 Why it is split this way

* **The browser does the vector search** because the Simmons server has PHP but no Node.js, so it cannot run the embedding model. The browser can (WebAssembly, through Transformers.js).
* **The server does the AI call** because the Anthropic API key must never be sent to a browser. PHP keeps it in a file outside the web pages and only returns the answer.
* **The index is built ahead of time** on a laptop. Embedding 206 documents takes minutes; doing it per visitor would be impossible.

This split is called a **hybrid** design: the browser decides *which documents are relevant*, the server decides *what to say about them*.

## 1.4 Data flow for one search

```
HOME PAGE (index.html)
  carousel.js saves the chosen audience in localStorage
  the search form submits by GET
        |
        v
search-results.html?audience=educators&q=earthquake
  search.js reads the URL parameters
        |
        |-- fetch data/index.json       (206 docs + vectors)
        |-- import Transformers.js      (from the jsDelivr CDN)
        v
load the MiniLM model, embed the question  ->  384 numbers
        |
        v
dot product with every document (filtered by audience)
        |
        v
top 6 document IDs
        |
        |  POST {query, persona, doc_ids}
        v
ask.php (server)
  validates the IDs, builds a context block, calls Claude Haiku
        |
        |  {answer, persona, results[6]}   (JSON)
        v
render() in search.js: answer text + cards + sidebar links
```

If any step in the browser fails, `search.js` falls back to server-only keyword search (Section 5.6). If the server call fails, the browser still shows the vector results without an AI answer.

# Part 2 — The data pipeline (built offline)

None of this runs on the web server. It produces `data/documents.json` (readable text) and `data/index.json` (the same plus vectors).

## 2.1 Source files (`data/sources/`)

| File | Contents |
|---|---|
| YES Curricula List.md | Youth Engineering Solutions units by section, with grade bands |
| Exhibits ... Alignment.md | 26 exhibits, the YES activity each matches, the MA STE standard, and the rationale |
| MA STE Standards ... Alignment.md | 20 standards, their curriculum category, YES units, and descriptions |
| STEM Research Documents Directory.md | The 100 curated PDF links |
| Information_Architecture_MOS_Ed_portal.xlsx | The IA: every link, its level in the menu, and its category |
| `site_links.json`, `site_pages.json` | The real mos.org / yes.mos.org page for each unit, exhibit and standard, and its official description |
| `link_replacements.json` | A working URL for each of 78 dead research-document links |
| `pdf_extracts.json` | The opening text of each linked document |

## 2.2 `fetch_site_pages.py`

Visits every mos.org / yes.mos.org URL and records its status, title, meta description and the first 1,500 characters of body text.

* `ThreadPoolExecutor(max_workers=8)` fetches 8 pages at a time instead of one after another. This is I/O-bound work (waiting on the network), so threads help.
* `BeautifulSoup` parses the HTML. It removes `script`, `style`, `nav`, `header` and `footer` tags so only content is left.
* The result is saved keyed by URL, so later scripts can look up a page's description by its URL.

## 2.3 `fetch_extracts.py`

Downloads each research document and extracts its opening text.

* `open_url()` tries two User-Agent strings (a browser one, then `curl/8.7.1`) because some hosts block one kind or the other. Fema.gov was one of them.
* PDFs are saved to a temp file and run through the command-line tool `pdftotext -l 3` (first three pages only).
* HTML pages are parsed with BeautifulSoup the same way as above.
* If the extracted text is under 80 characters, the status is `"no text"`. These are scanned PDFs with no machine-readable text. Two of the 99 are like this.
* Errors are caught and recorded in the result instead of crashing the whole run. That pattern ("record the failure, keep going") is what makes a 100-URL job practical.

## 2.4 `build_documents.py`

Reads all the sources and writes `documents.json`. Each document has `id`, `type`, `title`, `category`, `text` and `url`. The `text` field is what gets embedded, so it is where the search quality comes from.

**Helper functions**

| Function | What it does |
|---|---|
| `strip_md()` | Removes Markdown links, bold and underline markup so text is plain |
| `table_rows()` | Parses a Markdown table into lists of cells (skipping the header and `---` rows) |
| `norm()` | Normalises a unit name: lower-case, drops bracketed text and stop words like "engineering" and "yes", so "Engineering Earthquake-Resistant Buildings" can match "Earthquake-Resistant Buildings" in another table |
| `matches()` | True if a unit name equals, or ends with, one of the names in an "activity" cell |
| `activity_names()` | Splits a cell like `Wee Engineer Units (A, B) / Engineering C` into separate normalised names |
| `parse_yes()` | Reads the YES list into sections, each with its units |
| `parse_directory()` | Reads the 100 numbered research links with their section heading |
| `xlsx_categories()` | Maps each PDF URL to its Level 4 category in the spreadsheet |

**Document types produced (206 in total)**

| Type | Count | How its `text` is built |
|---|---|---|
| `yes-unit` | 53 | Unit name + section + official description + grade band + matched MA STE standards + related exhibits |
| `yes-overview` | 7 | One per YES section: its description and unit list |
| `exhibit` | 26 | Alignment rationale + official mos.org description + matched YES activity (or "curriculum gap") + primary standard |
| `ste-standard` | 20 | Standard description + category + YES units + exhibits that share the standard |
| `ste-overview` | 1 | The framework objectives |
| `research-document` | 99 | Title + publisher + category + the first 700 characters of the document |

**The research-document step in detail:** for each of the 100 directory entries it looks up a replacement URL (78 were dead), drops the one whose replacement duplicated `doc-001`, and skips any link whose extract status is not `ok` or `no text`. That leaves 99. The ID is `doc-001`, `doc-002` and so on.

**Why cross-linking matters:** a YES unit's text lists its aligned standards and related exhibits, and an exhibit's text lists its YES activity. That means a query about a *standard* can surface the *exhibit* too, even though the words differ, because the vector for the exhibit already "contains" the standard's meaning.

## 2.5 `src/embeddings.js` and `scripts/buildIndex.js` (Node.js)

```js
let embedderPromise = null;
function getEmbedder() {
  if (!embedderPromise)
    embedderPromise = pipeline("feature-extraction", "Xenova/all-MiniLM-L6-v2");
  return embedderPromise;
}
export async function embedText(text) {
  const embedder = await getEmbedder();
  const output = await embedder(text, { pooling: "mean", normalize: true });
  return Array.from(output.data);
}
```

* **Lazy singleton:** the model is loaded the first time it is needed, and the same Promise is reused. This pattern avoids loading a 23 MB model 206 times.
* **`pooling: "mean"`:** the model outputs one vector per word-piece; averaging them gives one vector for the whole text.
* **`normalize: true`:** scales the 384-number vector to length 1. This is the key to the search maths (Section 5.4).
* `buildIndex.js` loops over `documents.json`, embeds `` `${doc.title}. ${doc.text}` `` for each, and writes `index.json` = each document plus an `embedding` array. The file is about 2.4 MB.

## 2.6 `build_nav.py` — the navigation, from the IA spreadsheet

The navigation is the only HTML that is **generated**. It reads the IA spreadsheet and rewrites the block between `<!-- NAV:START -->` and `<!-- NAV:END -->` in both pages.

* `read_tree()` finds the header row ("Level 1 ..."), then for each row walks Level 1 → Level 5, creating nested `Node` objects. `Node.child()` uses `dict.setdefault` so repeated labels reuse the same node.
* `Node.href` picks a link: one shared URL becomes the target; several URLs (a category) become `#`.
* `render_item()` / `render_list()` recursively produce nested `<ul>` lists. A menu made only of leaf links gets the class `menu-scroll` (26 exhibits is long), while a menu that contains flyouts must not scroll or the flyouts would be clipped.
* `render_nav()` forces the persona order **Students, Parents, Educators, About** (the wireframe's order, not the spreadsheet's) and relabels them "For Students" and so on.
* `inject()` does a regex replace between the two comment markers (`re.S` lets `.` match newlines). Everything outside the markers is untouched, so hand edits survive re-running the script.
* `--depth` and `--dry-run` options let you shorten the menu or preview it.

**Design idea:** the spreadsheet is the single source of truth for site navigation. Change the IA, re-run the script, and the menus update. This is "generate, don't hand-write" for repetitive markup.

# Part 3 — Page design and HTML

## 3.1 From wireframe to markup

The A2 wireframes drew two pages. Each wireframe block became one semantic element:

| Wireframe block | HTML | Page |
|---|---|---|
| Navigation bar with logo | `<header>` containing `<nav class="site-nav">` | both |
| Hero with "Featured Exhibit" button | `<section class="hero">` | home |
| Ask LLM panel with 3 audience radios | `<section class="ask-llm">` with a `<form>` | both |
| Upcoming Exhibits carousel and dots | `<section class="exhibits">` | home |
| Calendar widget and Event Info | `<section class="events">` | home |
| Search query, restated question and AI answer | `<section class="query">` | results |
| Exhibit result cards | `<article class="exhibit-result">` | results |
| Resource Results sidebar | `<aside class="results-side">` containing `<section class="resource-results">` | results |
| FAQ, social icons, map | `<footer class="site-footer">` | both |

The wireframe was turned into HTML on the Linux machine. The markup was written, not generated, apart from the navigation.

## 3.2 Anatomy of `index.html` — Line by Line

Before diving in, understand that **every line in the HTML `<head>` has a job**. Missing even one can break the site or hurt accessibility.

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Museum of Science Education Portal</title>
  <link rel="stylesheet" href="css/colors.css">
  <link rel="stylesheet" href="css/layout.css">
</head>
```

### Breaking down each line

**Line 1: `<!DOCTYPE html>`**
- Tells the browser "This is a modern HTML5 document."
- Must be the very first line. No HTML is valid without it.

**Line 2: `<html lang="en">`**
- Opens the document and declares the language is English.
- `lang="en"` helps:
  - Screen readers pick the correct pronunciation
  - Browsers offer correct translation (Chrome's "Translate to..." feature)
  - Search engines know what language you are using

**Line 3: `<head>`**
- Not displayed on the page. Contains metadata and instructions.
- Think of it as "setup and configuration."

**Line 4: `<meta charset="UTF-8">`**
- Declares the text encoding: UTF-8 (which handles all world languages and symbols).
- **What breaks without this:** The page may display the em dash (—), accented letters like ñ, or emoji as gibberish.
- **This line must come first** among the meta tags because the browser needs to know the encoding before reading anything else.

**Line 5: `<meta name="viewport" content="width=device-width, initial-scale=1">`**
- **This is THE most important line for mobile.**
- Tells phones: "Use your real screen width (device width), not 980px."
- Without this line:
  - Phones render as if the screen were 980px wide
  - Your page shrinks to fit
  - Media queries never trigger (because the browser is lying about the width)
- `initial-scale=1` = "Start at 100% zoom, not zoomed out."

**Line 6: `<title>Museum of Science Education Portal</title>`**
- Appears in the browser tab and in search results.
- Makes accessibility better (screen readers announce it when the page loads).
- If you do not have a title, browsers show the URL.

**Line 7–8: `<link rel="stylesheet" href="..."`**
- Loads CSS files. Order matters:
  - `colors.css` first (defines the CSS variables in `:root`)
  - `layout.css` second (uses those variables)
- If reversed, `layout.css` would try to use `var(--blue-dark)` before it is defined. Modern browsers are forgiving, but it is a bad practice.

### Why this structure matters

```
Your HTML document structure:

<html lang="en">
  ├─ <head>
  │  ├─ <meta charset>      ← Encoding
  │  ├─ <meta viewport>     ← Mobile setup
  │  ├─ <title>             ← Page title
  │  ├─ <link rel="stylesheet">  ← CSS files (in order!)
  │  └─ (other invisible stuff)
  │
  └─ <body>
     └─ (everything visible on the page)
```

The `<head>` is **instructions to the browser**. The `<body>` is **content the visitor sees**.

## 3.3 Semantic HTML — Why These Elements Matter

**What you need to know first:** "Semantic" means "having meaning beyond just the visual look." A semantic element tells both the browser and assistive technology (screen readers) *what the content is*, not just how it looks.

**The wrong way (old-school, still seen in legacy code):**
```html
<div class="header">...</div>
<div class="sidebar">...</div>
<div class="article">...</div>
```
Problem: A screen reader sees `<div>` repeated 100 times and cannot understand the structure.

**The right way (semantic, what this site uses):**
```html
<header>...</header>      ← "This is the top of the page"
<nav>...</nav>            ← "This is navigation"
<article>...</article>    ← "This is a self-contained piece of content"
<aside>...</aside>        ← "This is related but separate"
<footer>...</footer>      ← "This is the bottom of the page"
```

### Key semantic elements and what they mean

#### Landmarks (screen readers can jump between these)

```html
<header>...</header>
```
- Typically the top of the page or section
- Contains the site logo, main title, tagline
- Use `<header>` once per page at the top, though it can appear inside sections too

```html
<nav aria-label="Main">...</nav>
```
- Contains navigation links
- Multiple `<nav>` can exist (e.g., main nav, footer nav)
- `aria-label="Main"` names it so screen readers can say "Jump to Main Navigation"
- **Without the label:** "Jump to Navigation" (unclear if it is main, footer, etc.)

```html
<main>...</main>
```
- The *primary* content of the page
- Screen readers jump here to skip repetitive headers/nav
- Only one `<main>` per page, usually

```html
<footer>...</footer>
```
- Typically the bottom of the page or section
- Use for copyright, secondary links, social media

#### Content structure

```html
<section>...</section>
```
- A themed group of content, usually with a heading
- Example: `<section class="hero">`, `<section class="ask-llm">`, `<section class="exhibits">`
- Tells screen readers "This is a logical group"

```html
<article>...</article>
```
- A self-contained piece of content that *could stand on its own*
- Each search result is an `<article>` because you could display it separately
- Inside a blog or news site, each post is an `<article>`
- Example: `<article class="exhibit-result">`

```html
<aside>...</aside>
```
- Content related to, but separate from, the main flow
- Typically a sidebar with supplementary information
- Example: the results sidebar with links to research documents

#### Media

```html
<figure>
  <img src="photo.jpg" alt="A description">
  <figcaption>This is what the photo shows</figcaption>
</figure>
```
- Groups an image with its caption
- The `<figcaption>` explains the image (alternative to `alt` text)
- Tells screen readers "This photo and caption belong together"

#### Emphasis (affects meaning, not just looks)

```html
<em>important point</em>    <!-- Emphasis; screen readers may emphasize it -->
<strong>critical warning</strong>  <!-- Strong importance -->
```

**vs. the wrong way:**
```html
<i>italic text</i>     <!-- Just visual; means nothing -->
<b>bold text</b>       <!-- Just visual; means nothing -->
```

- `<em>` and `<strong>` carry *semantic meaning* (the content is emphasized or important)
- `<i>` and `<b>` are visual-only and should not be used for text with meaning
- This site uses `<em>` on line 223 and `<strong>` on lines 296, 318, etc.

### How this site applies semantics

| Wireframe block | HTML element | Meaning |
|---|---|---|
| Navigation bar with logo | `<header>` with `<nav>` | "Top of page, contains navigation" |
| Main search and results | `<main>` or just the content flow | "Primary content goes here" |
| Each exhibit card | `<article class="exhibit-result">` | "This is a complete result, could be used elsewhere" |
| Resource sidebar | `<aside class="results-side">` | "Related info, not the main show" |
| Photo with caption | `<figure>` with `<figcaption>` | "Image and caption are a unit" |
| Footer | `<footer>` | "Bottom of page" |

### Why semantics matter (even if you cannot see the difference)

1. **Screen readers:** A person using a screen reader can jump from landmark to landmark without hearing every word.
2. **Search engines:** Google understands your page structure better, improving SEO.
3. **Future developers:** Code is clearer. `<article>` means "result card" in one glance, while `<div class="item">` requires reading nearby code.
4. **Browser defaults:** Some semantic elements get default styling (e.g., `<nav>` might get different spacing than a `<div>`).
5. **Accessibility tools:** Extensions that focus on page structure can highlight all `<article>` elements.

### A visual comparison

**Non-semantic (what not to do):**
```html
<div class="main-container">
  <div class="top">...</div>
  <div class="links">...</div>
  <div class="content">
    <div class="item">...</div>
    <div class="item">...</div>
  </div>
  <div class="bottom">...</div>
</div>
```
↑ A screen reader user has no idea which part is the main content, navigation, or results.

**Semantic (what this site does):**
```html
<body>
  <header>...</header>
  <nav aria-label="Main">...</nav>
  <main>
    <article class="exhibit-result">...</article>
    <article class="exhibit-result">...</article>
  </main>
  <footer>...</footer>
</body>
```
↑ Clear structure. Screen readers can jump, search engines understand, developers can skim.

## 3.4 Accessibility details worth knowing

**What you need to know first:** Accessibility is not optional—it is part of the job. Web content must be usable by people with disabilities (vision, hearing, motor, cognitive). The Web Content Accessibility Guidelines (WCAG) define standards; this site follows WCAG Level AA (industry standard).

### ARIA (Accessible Rich Internet Applications) attributes

ARIA attributes provide extra meaning to screen readers when HTML alone is not enough.

#### `aria-label`
```html
<nav aria-label="Main">...</nav>
```
- **What it does:** Gives a name to a landmark
- **Without it:** Screen reader says "Navigation" (generic)
- **With it:** Screen reader says "Main Navigation" (specific, helpful)
- Use `aria-label` when the visual element has no text to read (like an icon button) or when you need to clarify which nav this is

#### `aria-hidden="true"`
```html
<span aria-hidden="true">•</span>  <!-- A carousel dot -->
<span aria-hidden="true">♥</span>  <!-- A social icon -->
```
- **What it does:** Tells the screen reader "Skip this element; it is decorative."
- **Why it matters:** Carousel dots and social icons are visual indicators, not content. Reading "dot dot dot dot dot dot" is noise for a screen reader user. This site hides them with `aria-hidden="true"`.

### Radio buttons and labels

```html
<label>
  <input type="radio" name="audience" value="students">
  Students
</label>
```

**What it does:**
- The `<label>` wraps the input, so the entire text "Students" is clickable, not just the tiny radio button.
- Clicking the text toggles the radio.
- Screen readers announce "Students, radio button" (the text tells you what it is).

**Without the label (bad):**
```html
<input type="radio" name="audience" value="students">
<span>Students</span>  <!-- Separate; only the dot is clickable; screen reader reads them as unrelated -->
```

### Visually hidden content (for screen readers only)

```html
<h2 class="visually-hidden">Search Results</h2>
```

**What it does:**
- The heading is *not visible* on screen (hidden by CSS)
- But screen readers *do announce it* (kept in the accessibility tree)
- **Why this site uses it:** Heading levels matter. `index.html` has an `<h1>`, and skipping to `<h3>` (or having no heading on the results page) confuses screen readers. The `.visually-hidden` heading keeps the outline correct without cluttering the visual design.

**The CSS:**
```css
.visually-hidden {
  position: absolute;        /* Remove from flow */
  width: 1px;                /* Shrink to 1 pixel */
  height: 1px;
  margin: -1px;              /* Move off-screen */
  overflow: hidden;          /* Hide overflow */
  clip: rect(0,0,0,0);       /* Clip the content */
  white-space: nowrap;       /* Keep on one line */
  border: 0;                 /* No border */
}
```

This is different from `display: none`, which hides it from *everyone*, including screen readers.

### Image alt text (the most important accessibility feature)

```html
<img src="exhibits/exploring-ai.jpg" alt="Visitors interact with AI artwork at the museum">
```

**What alt text does:**
- Displays as text if the image fails to load
- Read by screen readers to describe the image
- Indexed by search engines
- **This site has alt text on every exhibit image** (line 223 in index.html, throughout the results)

**Good alt text:**
- Describes what is in the image, what it means
- Is concise (not a sentence, not a novel)
- Does not start with "Image of..." or "Picture of..." (screen readers already say that)

**Bad alt text:**
```html
<img src="photo.jpg" alt="">              <!-- Empty; image is ignored -->
<img src="photo.jpg" alt="photo123">      <!-- Generic; useless -->
<img src="photo.jpg" alt="A photo">       <!-- Vague; screen reader already said "image" -->
```

**Good alt text:**
```html
<img src="photo.jpg" alt="Group of students measuring earthquake-resistant building model">
```

### Keyboard navigation

Screen reader users and many others navigate with the keyboard, not the mouse. This site supports:

- **Tab key:** Moves focus between links, buttons, form fields
- **Arrow keys:** In the carousel, right/left arrows scroll by one card
- **Enter key:** Activates focused button or link
- **Space key:** Toggles radio buttons

The CSS for focus is important:
```css
a:focus, button:focus { outline: 2px solid var(--blue-bright); }
```
- Shows a visible outline when an element receives focus
- Essential for keyboard users to see where they are

### The form radio group and legend (and a known issue)

```html
<fieldset>
  <legend class="visually-hidden" hidden>I am a</legend>
  <label><input type="radio" name="audience" value="students"> Students</label>
  ...
</fieldset>
```

**What it does:**
- `<fieldset>` groups related form inputs
- `<legend>` names the group: "I am a [student/parent/educator]"
- The legend is visually hidden (`.visually-hidden`) but announced by screen readers
- **Screen readers say:** "Radio group: I am a. Options: Students, Parents, Educators"

**Known issue (Part 9, item 12):**
The `hidden` attribute on `<legend>` causes the legend to be hidden from screen readers too (because `hidden` is `display: none`). The `.visually-hidden` class becomes pointless. The fix is to remove `hidden` and rely only on `.visually-hidden`. This is on the known issues list and you should know about it for exams.

### Carousel accessibility

```js
carousel.setAttribute("role", "region");
carousel.setAttribute("aria-label", "Featured Exhibits");
carousel.setAttribute("tabindex", "0");
```

The JavaScript adds:
- `role="region"`: Tells screen readers "This is a landmark-like region"
- `aria-label="Featured Exhibits"`: Names the region
- `tabindex="0"`: Makes it focusable so keyboard users can reach it
- Arrow keys: Scroll left/right

**Why this matters:** Without these attributes, keyboard users cannot focus the carousel; screen readers cannot name it; it is invisible to assistive tech.

## 3.5 Checkpoint: Do you understand HTML and semantic markup?

After reading Part 3, you should be able to answer these questions without looking back.

- [ ] **What does `:root` do in CSS?** (Hint: It is the `<html>` element; variables defined there are global)
- [ ] **Why is the `<meta viewport>` tag critical?** (Hint: Without it, phones pretend to be 980px wide)
- [ ] **What is the difference between `<em>` and `<i>`?** (Hint: Meaning vs. looks)
- [ ] **Why do we use `<article>` for each search result?** (Hint: Self-contained content)
- [ ] **What does `aria-hidden="true"` do?** (Hint: Tells screen readers to skip decorative elements)
- [ ] **Why wrap an `<input>` in a `<label>`?** (Hint: Makes the whole label text clickable)
- [ ] **What is the `visually-hidden` CSS class for?** (Hint: Content that is hidden visually but announced by screen readers)

**If you answered yes to 6+ questions:** Excellent! You understand HTML structure. Move to Part 4.
**If you answered no to 3+ questions:** These are important for accessibility. Re-read **3.3 and 3.4** and ask questions.

---

```html
<form action="search-results.html" method="get">
  ...radios name="audience"...
  <input type="search" name="q" ...>
</form>
```

Submitting navigates to `search-results.html?audience=educators&q=earthquake+proof+buildings`. The browser builds that query string from each field's `name` and value. No JavaScript is needed for the hand-off, so it works even if the scripts fail. `search.js` then reads the same URL.

## 3.6 The carousel markup

Twenty-six `<figure class="card">` elements sit inside `<div class="carousel">`. Eighteen exhibits have a photo; eight use `<div class="placeholder-img">` with the exhibit name because no photo was provided. The six `<span>`s inside `.dots` are the pagination dots.

## 3.7 The results page has placeholder content

`search-results.html` ships with three static example articles, six "Document Title" resource rows, and lorem ipsum text. This is the wireframe, made real. When `search.js` runs, `render()` removes those placeholders and substitutes the real results. If JavaScript is disabled, the visitor sees the static example.

# Part 4 — The CSS

## 4.1 `colors.css` — the design tokens

**What you need to know first:** CSS variables are like containers that hold colors, sizes, and fonts. They make it easy to change the look everywhere at once.

```css
:root {
  --blue-dark: #00205C;   --blue-mid: #00318E;   --blue-bright: #0042BC;
  --gray-dark: #575757;   --gray-mid: #898989;   --gray-light: #BCBCBC;
  --purple-dark: #57007F; --purple-mid: #7900B2; --purple-bright: #9C00E5;
  --font-heading: "Cascadia Code", monospace;
  --font-body: Verdana, Geneva, sans-serif;
}
```

### Understanding `:root`

* `:root` is a CSS selector that targets the **entire document** — the `<html>` element itself.
* Any CSS variables (custom properties) defined inside `:root { }` are available **everywhere on the page**.
* Think of `:root` as a "global settings panel" at the top of your CSS file.

### How CSS variables work

A **CSS variable** (called a "custom property") starts with `--` and is used with `var()`:

```css
/* Define a variable */
:root { --blue-dark: #00205C; }

/* Use it anywhere */
h1 { color: var(--blue-dark); }
button { background-color: var(--blue-dark); }
.sidebar { border: 2px solid var(--blue-dark); }
```

**Why this is powerful:** If the design changes from blue to teal, you edit `:root` once and every element updates automatically. Without variables, you would have to find and edit `#00205C` in a hundred places — error-prone and slow.

### About the validator warning

The W3C CSS validator sometimes prints a warning saying "CSS variables are not statically checked". **This is not an error.** The validator simply cannot know what value `var(--blue-dark)` will have at runtime (it depends on the browser loading your CSS). You can safely ignore this warning.

### Utility classes

The file also defines utility classes like `.bg-purple-dark`, `.text-blue-mid`, and others. Most are not used yet on this site — they are "ready-made vocabulary" for Assignment 4. This is a best practice: define all your brand colors once so other CSS files can reuse them without repeating color values.

### Base rules (applied to everything)

After the `:root` variables, `colors.css` sets the defaults for the whole page:

* **Body text:** Verdana font in `--gray-dark` (a dark gray)
* **All headings:** Cascadia Code font in `--blue-dark` (the brand blue)
* **Links:** `--blue-bright` by default, changing to `--purple-bright` on hover

This "base layer" means you do not have to repeat the colors everywhere; they are inherited from these defaults.

### Font fallback: "What if the visitor does not have that font installed?"

```css
--font-heading: "Cascadia Code", monospace;
```

This line says: *"Use Cascadia Code if installed; otherwise use any monospace font."* The browser tries them left-to-right until it finds one available.

**Why no downloaded fonts?** This site does not download fonts from Google Fonts or similar. That choice keeps the site **fast** (no extra network requests) but means the heading font may vary between visitors' devices. This is an acceptable trade-off for speed.

## 4.2 `layout.css` — concept by concept

### Reset

```css
* { box-sizing: border-box; }
body { margin: 0; }
```

By default, `width: 100%` plus padding makes an element *wider* than 100%. `border-box` includes padding and border in the width, which makes layout arithmetic predictable. Almost every modern stylesheet starts with this.

### Flexbox (one-dimensional layout)

```css
.site-nav { display: flex; align-items: center; gap: 2.5rem; ... }
```

`display: flex` lays children out in a row. `align-items: center` centres them vertically. `gap` is the space between them. Flexbox is used for: the nav bar, the radios row, the carousel, the events row (`flex-wrap: wrap` lets it fold onto two lines), the footer (`justify-content: space-between` pushes the two halves apart), and the `.doc` rows.

### Grid (two-dimensional layout)

```css
.results-layout { display: grid; grid-template-columns: 3fr 2fr; gap: 0.75rem; }
.exhibit-result { display: grid; grid-template-columns: 1fr 1fr; }
.calendar-grid  { display: grid; grid-template-columns: repeat(6, 1fr); }
```

`fr` means "fraction of the leftover space". `3fr 2fr` gives the results column 60% and the sidebar 40%. This is the assignment's **two columns** requirement, and it appears at three levels (page, card, calendar).

### The dropdown menu

```css
.site-nav li { position: relative; }
.site-nav .sub { display: none; position: absolute; top: 100%; left: 0; z-index: 10; ... }
.site-nav .sub .sub { top: 0; left: 100%; }
.site-nav li:hover > .sub,
.site-nav li:focus-within > .sub { display: block; }
```

* Each `<li>` is `position: relative`, which makes it the reference point for its child.
* The submenu is `position: absolute; top: 100%` so it sits directly below its parent, without pushing other content around. `z-index: 10` keeps it above the page.
* A second-level menu is `top: 0; left: 100%`: beside its parent, forming a flyout.
* `li:hover > .sub` shows a menu on mouse hover. The `>` means "direct child only", so hovering "Students" does not open every nested menu at once.
* `:focus-within` does the same job for keyboard users (and for taps on a phone): the menu stays open while any link inside it has focus. This is a CSS-only dropdown with no JavaScript.
* `.menu-scroll { max-height: 70vh; overflow-y: auto; }` lets a long list (26 exhibits) scroll within 70% of the screen height.
* `.has-sub > a::after { content: "\25B8"; }` adds a small ▸ arrow with a pseudo-element, so no extra HTML is needed.

### The carousel (no library)

```css
.carousel { display: flex; gap: 1rem; overflow-x: auto; scroll-snap-type: x mandatory; }
.carousel .card { flex: 0 0 min(300px, 70%); scroll-snap-align: start; }
```

* `overflow-x: auto` makes the row scroll sideways when it is wider than the screen. On a phone this is native swipe scrolling.
* `scroll-snap-type: x mandatory` plus `scroll-snap-align: start` makes cards "click" into place.
* `flex: 0 0 min(300px, 70%)` means *do not grow, do not shrink, base width = the smaller of 300 px or 70% of the container*. `min()` lets one rule handle both wide and narrow screens.

### Images

```css
.card img, .exhibit-result img { display: block; width: 100%; aspect-ratio: 16 / 9; object-fit: cover; }
```

* `aspect-ratio: 16 / 9` reserves the right height before the image loads, which prevents the page from jumping.
* `object-fit: cover` crops rather than stretches an image that does not match the box.
* The source files are also resized to 1200×675 pixels. CSS only controls display size; shrinking the actual file is what saves bandwidth (the assignment's image-manipulation point).

### Result cards

`.exhibit-result` is a two-column grid: `.info` (grey panel with title, snippet, standard, button) next to the `<figure>`. `.yes-card .yes-media` replaces the photo with a dark-blue panel with a purple `YES UNIT` badge (`.yes-badge`), because YES units have no photo. `border-radius: 999px` makes a pill shape.

### Buttons

`.btn` is a link styled as a pill (`display: inline-block` so padding works, `border-radius: 999px`). `.btn-dark` flips the colours.

### Visually hidden

```css
.visually-hidden { position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip: rect(0,0,0,0); white-space: nowrap; border: 0; }
```

Shrinks an element to nothing and moves it off-flow without removing it from the accessibility tree. This is different from `display: none`, which hides it from everyone.

## 4.3 Responsive design — Media Queries Explained

**What you need to know first:** Media queries are "if statements for CSS". They let you write rules that only apply at certain screen sizes. This is how one website looks good on a phone *and* a desktop.

### The concept: "Desktop-first" vs. "Mobile-first"

This site uses **desktop-first design**:
1. Write the base CSS rules for wide screens (desktops)
2. Add media queries that *override* those rules for smaller screens

**Desktop-first flow:**
```
Wide screen (1200+ px):
  ↓ [Base CSS — full layout, big text, sidebars visible]
  
Tablet (600–800 px):
  ↓ [Media query @media (max-width: 800px) — reduces heading sizes, stacks sidebar]
  
Phone (< 600 px):
  ↓ [Media query @media (max-width: 600px) — vertical nav, full-width buttons]
```

### Understanding `@media` syntax

```css
@media (max-width: 800px) {
  /* These rules apply ONLY when the screen is 800 px wide or narrower */
  .results-layout {
    grid-template-columns: 1fr;  /* Change from 2 columns to 1 */
  }
}
```

**Breaking it down:**
- `@media` = "Start a conditional rule"
- `(max-width: 800px)` = "Only apply this if the viewport is 800 pixels or less"
- Inside the `{ }` are normal CSS rules that override the base rules above them

### Practical example: What the 800px query changes

**Tablet screen (≤ 800px):**

Before (desktop):
```
┌────────────────────────────────────┐
│          Results (3fr)             │  Sidebar
│                                    │   (2fr)
│                                    │
└────────────────────────────────────┘
```

After (tablet, from media query):
```
┌────────────────────────────────────┐
│      Results (1fr — full width)    │
├────────────────────────────────────┤
│      Sidebar (now below)           │
└────────────────────────────────────┘
```

The CSS that does this:
```css
/* Base (desktop) */
.results-layout { 
  display: grid; 
  grid-template-columns: 3fr 2fr;  /* Side by side: results take 60%, sidebar 40% */
  gap: 0.75rem; 
}

/* At 800px and below (tablet) */
@media (max-width: 800px) {
  .results-layout {
    grid-template-columns: 1fr;  /* Only one column now */
  }
}
```

### The 600px query changes (phone)

**Phone screen (≤ 600px):**

Stacking changes:
- Navigation: from horizontal row → vertical stack
- Audience radios: from row → stacked vertically
- Exhibit cards: from side-by-side → one on top of the other
- Footer: from row → stacked

**Code example for navigation:**
```css
/* Desktop (default) */
.site-nav {
  display: flex;        /* Row by default */
  gap: 2.5rem;
}

/* Tablet */
@media (max-width: 800px) {
  .site-nav {
    flex-wrap: wrap;    /* Wrap to next line if needed */
  }
}

/* Phone */
@media (max-width: 600px) {
  .site-nav {
    flex-direction: column;  /* Stack vertically */
  }
}
```

### Complete breakdown of all media query changes

| Breakpoint | What changes | Why |
|---|---|---|
| **Desktop (1000+px)** | Nothing — these are the base rules | Designed for desktop first |
| **Tablet (≤800px)** | Results sidebar stacks below results; nav wraps; headings shrink (2.5rem → 2rem, 2rem → 1.75rem) | Tablet screens are narrower; stacking saves vertical space and keeps readable column widths |
| **Phone (≤600px)** | Nav stacks vertically; dropdowns become full-width instead of floating; carousel cards grow to 90% width; radios stack; exhibit result becomes 1 column (photo moves above text with `order: -1`); footer stacks | Phones are very narrow; stacking is the only readable layout; full-width controls are easier to tap |

### Why later media queries override earlier ones

```css
/* Base desktop rule (applies everywhere) */
.nav { gap: 2.5rem; }

/* Tablet rule (applies at 800px and below, overriding the base) */
@media (max-width: 800px) {
  .nav { gap: 1rem; }  /* ← Narrower spacing */
}

/* Phone rule (applies at 600px and below, overriding both above) */
@media (max-width: 600px) {
  .nav { gap: 0.5rem; }  /* ← Even narrower */
}
```

**The key insight:** In CSS, **later rules win** when they have the same specificity. That is why the media queries are at the *bottom* of the file. If you moved them to the top, the base rules below them would override them, breaking everything.

**Visual timeline:**
```
Viewport width:     1200px → 800px → 600px → 300px
                    Desktop    Tablet   Phone   Small Phone
Applied rules:      
  .nav { gap: 2.5rem }  (base, never overridden on this screen size)
              ↓ When ≤800px:
         .nav { gap: 1rem }  (overrides the base)
                      ↓ When ≤600px:
                 .nav { gap: 0.5rem }  (overrides both above)
```

### Relative units: Why `rem` and percentages matter

```css
h1 { font-size: 2.5rem; }   /* ← Scales if user increases browser font size */
p  { width: 90%; }          /* ← Adapts to screen width */
button { padding: 0.5rem; } /* ← Scales with other text */
```

- **`rem`** (root em) = relative to the base font size (usually 16px). If a user increases their browser's font size, `2.5rem` scales up.
- **`%`** (percentage) = relative to parent width. `90%` means "90% of my container's width".
- **`fr`** (fraction) = "portion of leftover space in a grid". `3fr 2fr` means "first gets 60%, second gets 40%".

**Fixed pixels are used only for small decorative things:**
- Carousel dots: `8px`
- Logo height: `48px`
- Thin borders: `1px`

These do not change because they represent precise visual details, not text or layout.

### How to test responsive design

**Method 1: Browser DevTools**
1. Right-click → "Inspect"
2. Click the device toolbar icon (phone/tablet icon)
3. Choose a device or type a custom width
4. Watch the layout respond

**Method 2: Automated screenshot (what I did)**
- Used Playwright to take a screenshot at exactly 390px wide (iPhone-sized)
- Verified the layout is readable and buttons are tappable

### Common mistakes to avoid

| Mistake | Why it breaks |
|---|---|
| `@media (max-width: 800px)` placed *above* the base rules | Later rules override earlier ones, so the base rules (below) win, breaking the mobile layout |
| Mixing fixed units (`px`) everywhere | The layout does not adapt; text does not scale; phone users see tiny text |
| `@media (min-width: 800px)` for mobile-first without a full base layer | Assumes everything below 800px is handled; forgets that "default" is 0px up |
| Forgetting the `meta viewport` tag | Phones pretend to be 980px wide and shrink everything; media queries apply to the fake width, not the real one |

### The critical line you must have in every responsive HTML file

```html
<meta name="viewport" content="width=device-width, initial-scale=1">
```

**Without this line:** Phones will render at 980px and shrink the whole page. Your media queries will never trigger because the browser is lying about the screen width.

**With this line:** Phones use their real width (390px, 412px, etc.), and media queries work as intended.

## 4.4 Checkpoint: Do you understand CSS and media queries?

After reading Part 4, you should be able to answer these questions without looking back.

- [ ] **What is a CSS variable (custom property) and how do you use it?** (Hint: Defined with `--name:` value, used with `var(--name)`)
- [ ] **Why is `:root` important for CSS variables?** (Hint: Makes variables available globally)
- [ ] **What is a media query and when does it apply?** (Hint: `@media (max-width: 800px)` applies at that width or narrower)
- [ ] **Why are media queries placed *after* base rules in the file?** (Hint: Later rules override earlier ones)
- [ ] **What is the difference between `rem` and `px` units?** (Hint: `rem` scales with font size, `px` is fixed)
- [ ] **What is `grid-template-columns: 3fr 2fr`?** (Hint: Divides space into two columns, 60% and 40%)
- [ ] **Why do you need `<meta name="viewport"...` for media queries to work on phones?** (Hint: Without it, phones lie about their screen width)
- [ ] **What is `flex: 0 0 min(300px, 70%)`?** (Hint: Do not grow/shrink, base width is 300px or 70%, whichever is smaller)

**If you answered yes to 7+ questions:** Excellent! CSS is hard; you have passed. Move to Part 5.
**If you answered no to 4+ questions:** These are critical for responsive design. Re-read **4.1 and 4.3** and test in the browser.

---

# Part 5 — JavaScript

## 5.1 Why JavaScript is loaded the way it is

```html
<script src="js/carousel.js" defer></script>
```

`defer` downloads the script while the page is parsing and runs it only after the HTML is fully parsed, so `document.querySelector` always finds its elements. `index.html` loads only `carousel.js`; `search-results.html` loads `carousel.js` and `search.js`, in that order.

## 5.2 `carousel.js`

The file has two **IIFEs** (Immediately Invoked Function Expressions): `(function () { ... })();`. The function runs once, and its variables are private. This stops `const carousel` from leaking into other scripts.

### Part A — the carousel

```js
const carousel = document.querySelector(".carousel");
if (!carousel) return;
```

The guard is important: `carousel.js` also loads on the results page, which has no carousel. Returning early avoids errors.

```js
function updateDots() {
  const idx = Math.round(carousel.scrollLeft / carousel.scrollWidth * dots.length);
  dots.forEach((d, i) => d.classList.toggle("active", i === idx));
}
```

* `scrollLeft` is how far the row has scrolled; `scrollWidth` is the total width of all 26 cards. Their ratio times 6 gives which of the 6 dots to highlight. Each dot therefore stands for a *region* of the strip, not a single card.
* `classList.toggle("active", condition)` adds the class when the condition is true and removes it when false. One line does the whole highlight.
* `carousel.addEventListener("scroll", updateDots, { passive: true })`: `passive: true` promises the handler will not call `preventDefault()`, so the browser can keep scrolling smooth.

```js
dot.addEventListener("click", () => {
  const target = (carousel.scrollWidth / dots.length) * i;
  carousel.scrollTo({ left: target, behavior: "smooth" });
});
```

Clicking dot *i* scrolls to the start of region *i*, animated.

Keyboard support: `ArrowRight` / `ArrowLeft` call `scrollBy` by one card width plus the 16 px gap.

### Part B — remembering the audience

```js
const KEY = "mos-audience";
const saved = localStorage.getItem(KEY);
if (saved) document.querySelectorAll(`input[name="audience"][value="${saved}"]`)
                    .forEach((r) => { r.checked = true; });
radio.addEventListener("change", () => {
  localStorage.setItem(KEY, radio.value);
  // On the results page, switching audience re-runs the current question
  if (form && q.value.trim() && location.pathname.endsWith("search-results.html")) form.requestSubmit();
});
```

`localStorage` stores small strings in the browser, per site, forever. When the visitor picks "Educators" on the home page, it is saved; any page that loads later pre-selects it. The template literal `` `...${saved}...` `` builds a CSS attribute selector. On the results page, clicking a different audience also **re-submits the form** (`requestSubmit()`), so the same question is searched again for the new audience.

### Part C — form validation

```js
form.addEventListener("submit", (e) => {
  const q = form.querySelector('input[name="q"]');
  if (q && !q.value.trim()) {
    e.preventDefault();
    q.focus();
    q.setCustomValidity("Please enter a question.");
    q.reportValidity();
  } else if (q) { q.setCustomValidity(""); }
});
```

`e.preventDefault()` cancels the navigation. `setCustomValidity` + `reportValidity()` shows the browser's native speech-bubble error. Clearing the custom message afterwards is essential, or the field would stay invalid forever.

## 5.3 `search.js` — the search engine

### Constants and state

```js
const params   = new URLSearchParams(location.search);
const query    = (params.get("q") || "").trim();
const KNOWN_AUDIENCES = Object.keys(PERSONA_TYPES);
const urlAudience   = (params.get("audience") || "").toLowerCase();
const savedAudience = localStorage.getItem("mos-audience");
const audience = [urlAudience, savedAudience, "educators"].find((a) => KNOWN_AUDIENCES.includes(a));
localStorage.setItem("mos-audience", audience);
```

`URLSearchParams` parses `?audience=...&q=...` for you. The audience comes from the URL first, then the saved localStorage value, then "educators", and it must be one of the three known personas (`.find()` returns the first candidate that passes `includes`). The chosen audience is saved back to localStorage, so the URL always wins over a stale memory. *(Earlier versions used `||` and accepted any string; combined with a results-page radio list that had no "Parents" button, an old "parents" choice silently stuck to new searches.)*

```js
const PERSONA_TYPES = {
  students:  ["exhibit", "yes-unit", "yes-overview", "research-document"],
  parents:   ["exhibit"],
  educators: null,
};

const STUDENT_EXHIBIT_SLOTS = 3;
const STUDENT_PAPER_SLOTS   = TOP_K - STUDENT_EXHIBIT_SLOTS;
```

The persona filter: students see exhibits, YES units and research PDFs but not standards; parents see only exhibits; `null` means no filter. The **student use case** is "I have to write a paper on one of the exhibits", so a query like "I need to write a paper on AI" must return the exhibit *and* sources to cite. If students were ranked in one pool, the top 6 could be all exhibits or all PDFs, so `STUDENT_EXHIBIT_SLOTS` reserves 3 slots for exhibits/YES material and the other 3 for research documents. PHP has the same table and the same 3 + 3 split in its keyword fallback (the type table is enforced a second time on the server).

### Safety helpers

```js
function esc(str) { return str.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); }
```

Every piece of data that goes inside an HTML string passes through `esc()`. Without it, a document title containing `<script>` would run as code. This is called **XSS (cross-site scripting)** prevention.

```js
function mdToHtml(text) {
  return esc(text)
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\*([^*]+)\*/g,     "<em>$1</em>");
}
```

The order matters: **escape first, then add tags**. If you converted markdown first and escaped afterwards, the `<strong>` tags would be escaped too. The regexes turn `**bold**` and `*italic*` into real tags. This was added because the model sometimes replied with markdown asterisks, which showed as literal `**`. The server prompt now asks for plain prose, and this function is the safety net.

### Building cards

`buildExhibitCard(r)` returns an HTML string using a **template literal** (back-ticks with `${...}`).

* For an `exhibit`, it works out the image path with `exhibitImgSrc(url)`: take the last segment of the exhibit's mos.org URL (strip any `?query`/`#hash` and trailing slashes). `https://www.mos.org/visit/exhibits/exploring-ai-making-invisible-visible` → `images/exhibits/exploring-ai-making-invisible-visible.jpg`. **This works because the photos were saved under the URL slug** (a naming convention, not a lookup table). Exhibits without a photo fall back to the grey placeholder via `onerror`. *(An earlier version slugified the title instead, which matched only 6 of 18 photos; the URL slug matches all 18.)*
* The image has `onerror="this.closest('figure').innerHTML='<div class=placeholder-img>...</div>'"`, so a missing photo is replaced by a grey placeholder instead of a broken-image icon. This is how exhibits without photos still look fine.
* For a YES unit or overview it builds the blue `.yes-media` panel with a badge ("YES Unit" or "YES Overview") instead.
* `target="_blank" rel="noopener"` opens external links in a new tab; `noopener` stops the new page from controlling the old one.

`buildDocCard(r)` builds the sidebar row: a "PDF" icon box for research documents (or an emoji from `typeIcon()` for other types), a linked title and a snippet.

### `render(data)`

```js
const exhibits = results.filter((r) => r.type === "exhibit" || r.type === "yes-unit");
const docs     = results.filter((r) => !exhibits.includes(r));
```

Exhibits and YES units go in the main column; everything else (standards, overviews, research documents) goes in the sidebar. Then:

* the old static `<article>`s are removed (`querySelectorAll(...).forEach(el => el.remove())`);
* new cards are built; each string is turned into a DOM node via a throw-away `<div>` and `innerHTML`, collected into a **DocumentFragment**, and appended once. Appending a fragment causes a single page re-layout instead of one per card;
* if a group is empty, a friendly "No ... results" message is added;
* the AI answer is placed in the paragraph with `innerHTML = mdToHtml(answer)`.

### 5.4 The vector maths

```js
function dot(a, b) { let s = 0; for (let i = 0; i < a.length; i++) s += a[i] * b[i]; return s; }
```

Each text is turned into a point in 384-dimensional space, and texts with similar meaning end up pointing the same way. The **cosine similarity** of two vectors measures the angle between them. When both vectors have length 1 (which `normalize: true` guarantees), cosine similarity equals the **dot product**: multiply matching numbers and add them up. The result is between −1 and 1; larger means more similar.

```js
function vectorSearch(queryVec, docs, persona) {
  const allowed = PERSONA_TYPES[persona] || null;
  const ranked = docs
    .filter((d) => allowed === null || allowed.includes(d.type))
    .map((d) => ({ doc: d, score: dot(queryVec, d.embedding) }))
    .sort((a, b) => b.score - a.score);

  if (persona !== "students") return ranked.slice(0, TOP_K);

  const papers   = ranked.filter((r) => r.doc.type === "research-document");
  const exhibits = ranked.filter((r) => r.doc.type !== "research-document");
  return [
    ...exhibits.slice(0, STUDENT_EXHIBIT_SLOTS),
    ...papers.slice(0, STUDENT_PAPER_SLOTS),
  ].sort((a, b) => b.score - a.score);
}
```

A pipeline: **filter** by audience → **map** each document to a score → **sort** highest first → **slice** the top 6. Students get a variation: split the ranked list into exhibits and research papers, take the best 3 of each, then re-sort by score. 206 documents × 384 numbers is about 80,000 multiplications, which is trivial for a browser.

**Why this beats keyword search:** a search for "earthquake proof buildings for kids" returns "Engineering Earthquake-Resistant Buildings" even though "proof" and "resistant" are different words. The model learned during training that they mean similar things. That is what "semantic" means.

### 5.5 `runSearch()` — the main flow

```js
[indexDocs, lib] = await Promise.all([
  fetch(INDEX_URL).then((r) => { if (!r.ok) throw new Error(...); return r.json(); }),
  import(TRANSFORMERS_URL),
]);
```

* `async` / `await` lets asynchronous code read top-to-bottom. `await` pauses *this function* (not the whole page) until a Promise resolves.
* `Promise.all([a, b])` runs both jobs **at the same time** and waits for both. Downloading the 2.4 MB index and the Transformers.js library in parallel saves time.
* `import(url)` is a **dynamic import**: it loads a JavaScript module from a URL at runtime. That is how the library comes from the jsDelivr CDN without a build step. It works in a plain (non-module) script.
* `fetch(...).then(...)` is the older Promise style; `await` is the newer one. Both appear in this file.
* `lib.env.allowLocalModels = false;` tells the library to download the model from Hugging Face instead of looking on the local disk.

```js
embedder = await lib.pipeline("feature-extraction", MODEL, { progress_callback: ... });
```

Downloads and starts `Xenova/all-MiniLM-L6-v2` (about 23 MB, runs on WebAssembly). `progress_callback` updates the status text ("Loading model: model.onnx 42%"). After the first visit the browser may serve it from cache, but see Part 9, item 8.

```js
const output = await embedder(query, { pooling: "mean", normalize: true });
const queryVec = Array.from(output.data);
```

**Critical detail:** the browser must use *exactly* the same settings (mean pooling, normalised) as the Node script that built `index.json`. If they differed, the numbers would not be comparable. I checked that vectors built in Node and in the browser match with a similarity of 1.0000.

```js
body: JSON.stringify({ query, persona: audience, doc_ids }),
```

Only the *IDs* of the top 6 documents are sent, not the whole documents or vectors. The server already has the data.

### 5.6 Fallbacks (graceful degradation)

| If this fails | What happens |
|---|---|
| Fetching `index.json` or the library (network, CDN blocked) | `serverFallback()`: POST just `{query, persona}`; PHP does keyword search and the AI answer |
| Loading the model | Same: `serverFallback()` |
| The POST to `ask.php` (server down, key missing) | Shows the six vector results with the message "(AI answer unavailable — showing search results only)" |
| `serverFallback()` also fails | `renderError("Search failed: ...")` |
| Empty query | "No query provided" message |

A site that has several independent ways to produce *some* answer is more robust than a site with one perfect path.

## 5.7 Scope note

`search.js` is a classic script, so every top-level `const` and `function` is global. That is acceptable for a one-page-per-script site but would collide if two scripts used the same name. Wrapping it in an IIFE like `carousel.js`, or converting to an ES module, would fix that.

# Part 6 — The server: `ask.php`

## 6.1 The request in one picture

```
POST ask.php   { "query": "...", "persona": "educators", "doc_ids": ["exh-004", ...] }
  -> checks the request, loads the key and index, picks documents, asks Claude
  <- { "answer": "...", "persona": "...", "results": [ {id,title,category,type,url,score,snippet} x6 ] }
```

## 6.2 Section by section

| Section | What it does |
|---|---|
| **Headers** | `Content-Type: application/json` tells the browser what is coming. `Access-Control-Allow-*` are CORS headers; an `OPTIONS` pre-flight request is answered with 204 and no body. |
| **Config** | `define()` constants for the key path, index path, model name, `TOP_K = 6` and `MAX_TOKENS = 350`. `MAX_TOKENS` caps the length (and cost) of the answer. |
| **`PERSONA_TYPES`** | Same table as JavaScript. The server re-checks it, so a tampered browser cannot request types it should not see. |
| **`json_error()`** | Sends an HTTP status code and a JSON error, then `exit`s. |
| **Parse request** | `file_get_contents('php://input')` reads the raw POST body. PHP's normal `$_POST` is empty for JSON requests, so you read the raw stream and `json_decode` it. `??` is the null-coalescing operator: "use this, or the default if missing". An unknown persona silently becomes `educators`. |
| **Load key** | Reads `/users/c/colek/.anthropic_key` (one level *above* the web folder, so it cannot be downloaded by URL), trims it, and checks that it starts with `sk-`. |
| **Load index** | `json_decode(..., true)` turns the JSON file into PHP arrays. |
| **Retrieval** | Two modes (below). |
| **Context** | Builds a numbered text block: type, title, category, the first 400 characters of text (700 for exhibits, so their closing "Matched YES learning activity" line is never cut off), and the link. |
| **System prompt** | A PHP heredoc (`<<<SYSTEM ... SYSTEM`), which is a multi-line string. It tells Claude to answer in 2–4 sentences, cite only the given titles, end with one suggestion, never invent resources, and use plain prose with no markdown. It also says that an exhibit's "Matched YES learning activity" is a direct curriculum link, so a Parents search for earthquakes recommends Engineering Design Workshop (matched to *Engineering Earthquake-Resistant Buildings*) instead of answering "no match". |
| **Claude call** | cURL: POST JSON to `https://api.anthropic.com/v1/messages` with headers `x-api-key` and `anthropic-version`. SSL verification is on. 30-second timeout. |
| **Response** | If cURL or HTTP failed, a readable placeholder answer is used. Otherwise it reads `content[0].text`. The results array is rebuilt with only the fields the browser needs, plus a 200-character `snippet`. |

## 6.3 The two retrieval modes

**Hybrid mode** (when `doc_ids` is present):

```php
foreach (array_slice($doc_ids, 0, TOP_K * 2) as $id) {
    if (!preg_match('/^(yes|exh|ste|doc)-\d{3}$/', $id)) continue;
    if (!isset($id_map[$id])) continue;
    if ($allowed !== null && !in_array($doc['type'], $allowed, true)) continue;
    $top[] = ['doc' => $doc, 'score' => 1.0];
    if (count($top) >= TOP_K) break;
}
```

Treat anything from the browser as untrusted: take at most 12 IDs, require each to match a strict pattern, exist in the index, and be an allowed type. The browser's ranking order is kept. The score is a placeholder `1.0` because PHP did not compute it.

**Keyword fallback** (no `doc_ids`):

* Split the query into words, lower-case.
* For each allowed document, count how many query words longer than 2 letters appear in its title, category and text (`str_contains`).
* Score = hits ÷ number of terms; sort high to low (`usort` with an arrow function and the spaceship operator `<=>`); keep the top 6.
* If nothing matched at all, return the first 6 allowed documents so the page is never empty.

This is crude: "building" will not match "buildings" semantically, only by substring. That is why the vector path is the primary one.

## 6.4 Why a server step at all?

* **Secrecy:** a key in JavaScript is visible to anyone using View Source. A key in a PHP file that is never output stays on the server.
* **RAG (retrieval-augmented generation):** the model is *only* shown six retrieved documents and told to use only those. It cannot cite a resource that is not in the index, which sharply reduces made-up answers.
* **Cost:** Claude Haiku 4.5 costs a fraction of a cent per search (roughly $0.0003).

## 6.5 Deployment facts you may be asked about

* Simmons serves plain HTTP only from this network, and runs Apache with PHP 8.4. There is no Node.
* Apache's `$_SERVER['HOME']` is `/usr/share/httpd`, not your home folder, so the key path is hard-coded.
* The key file needed `chmod 604` so that the Apache user could read it (see Part 9, item 6).
* The index is read from `__DIR__ . '/data/index.json'`, meaning "the data folder next to this script".

# Part 7 — Following one search end to end

Query: **"earthquake proof buildings for kids"**, audience **students**.

1. On the home page the student radio is saved into `localStorage` (carousel.js, Part B). The form submits (carousel.js checks the box is not empty) to `search-results.html?audience=students&q=earthquake+proof+buildings+for+kids`.
2. `search-results.html` loads, carousel.js restores the radio, and search.js runs. `query` and `audience` come from the URL. Both text inputs are filled with the query.
3. The status line reads "⏳ Loading search index…". `Promise.all` fetches `index.json` and imports Transformers.js in parallel.
4. The model loads, with progress shown. The query is embedded to 384 numbers.
5. `vectorSearch` keeps only `exhibit`, `yes-unit`, `yes-overview` and `research-document` documents (students), scores them, and keeps the best 3 exhibit/YES items plus the best 3 research papers. The first is "Engineering Earthquake-Resistant Buildings".
6. The six IDs go to `ask.php`. PHP validates them, builds the context text, and calls Claude with the persona "students".
7. Claude returns 2–4 sentences. PHP returns JSON.
8. `render()` removes the placeholders, shows the answer, builds the cards (blue YES cards for units, photo cards for exhibits) and the sidebar.

# Part 8 — Design decisions and trade-offs

| Decision | Reason | Cost |
|---|---|---|
| Browser-side embeddings | Simmons has no Node | First visit downloads about 23 MB model and 2.4 MB index |
| Server-side Claude call | Keeps the key secret | Needs PHP, and spending is tied to your account |
| Index built offline | Fast, repeatable | Must be rebuilt when documents change |
| Pure CSS carousel and dropdowns | No libraries; fast; accessible | Dots are approximate (6 dots for 26 cards) |
| Colours as CSS variables | One-place palette changes | Validator warnings |
| Persona filter in both JS and PHP | Defence in depth | Two copies to keep in sync |
| Static placeholder content kept in the HTML | Matches the wireframe; works without JS | Placeholders show briefly before results load |
| Replace 78 dead links | Every search result opens | The links differ from the spreadsheet's originals |
| Desktop-first media queries | Wireframes were designed for desktop | Mobile styles are overrides, which is more CSS than mobile-first |

# Part 9 — Known issues and honest caveats

I found these while reading the code for this guide. None stops the site from working, but you should know about them before you are asked about them.

1. **CSS selector typo.** In the 600 px block, `.ask-llm.compact .fieldset { flex-direction: column; }` targets a class named `fieldset`, but the element is a `<fieldset>` tag. It should be `.ask-llm.compact fieldset`. The radios on the results page still stack because the earlier rule `.ask-llm fieldset` already does it, so you do not see the effect.
2. **~~"Caretakers" does not match a persona~~ (fixed).** The results-page wireframe labels the third radio "Caretakers", but the home-page wireframe (the reference) and the nav say "Parents". The first build used `caretakers` with no Parents radio, so a `?audience=parents` URL left every radio unchecked, and the next search sent no audience and silently reused the saved "parents". Now the results page offers Students / Parents / Educators like the home page, the URL audience wins over the saved one, unknown values become educators, and clicking a radio re-runs the search.
3. **First carousel dot is always purple.** The rule `.dots span:first-child` colours it unconditionally, so after scrolling it stays purple alongside the active dot.
4. **YES cards on a phone.** `figure { order: -1 }` puts photos above text, but YES cards use a `div`, not a `figure`, so their blue panel stays below the text. It still looks acceptable.
5. **Stale comments in `ask.php`.** The header says the key is in `~/.anthropic_key` and the index in `../data/index.json`, and that it accepts only `query` and `persona`. In reality the key is at `/users/c/colek/.anthropic_key`, the index is `data/index.json`, and it also accepts `doc_ids`.
6. **The key file is readable by other accounts.** `chmod 604` means the owner can read/write and *everyone else can read*. On a shared university server another user could in principle read it. It was needed to let Apache read the file. Keep the Anthropic spending cap low (a few dollars) and delete or rotate the key after the course.
7. **`ask.php` can be called by anyone.** `Access-Control-Allow-Origin: *` and no rate limiting mean someone who finds the URL could run up your Claude usage. The `MAX_TOKENS` cap and a spending limit are the only protection. A production site would add rate limiting and restrict the allowed origin.
8. **The model is not "kept loaded" between searches.** Each search is a full page load, so the model is re-initialised every time. Whether it must be *re-downloaded* depends on browser caching, and the Cache Storage API that Transformers.js relies on needs a secure context (HTTPS or localhost). The site is served over plain HTTP, so caching may not work. I have not measured this. Using HTTPS if Simmons allows it, or turning the results into a single page that does not reload, would keep the model in memory.
9. **`ask.php` parses the whole 2.4 MB index per request,** including the vectors it does not use. A slimmer copy without embeddings would be faster.
10. **`search.js` has global variables** (Section 5.7).
11. **Exhibit images depend on a naming convention.** If an exhibit's mos.org URL changes, its image will silently fall back to the grey placeholder. (Fixed once already: the code originally slugified the *title*, which matched only 6 of 18 photos; it now uses the URL slug.)
12. **`<legend class="visually-hidden" hidden>`.** The `hidden` attribute is display:none, so the legend is hidden from screen readers too, making the `visually-hidden` class pointless. Removing `hidden` (and keeping the class) would name the radio group for assistive technology.
13. **Placeholder content is visible to visitors without JavaScript** (the lorem ipsum cards).
14. **Hybrid-mode score is always 1.0** in the PHP response. The real score exists only in the browser.
15. **Documentation drift.** `DOCUMENTATION.md` still describes the pages as having "no JavaScript yet" and lists 260 documents. This guide supersedes it.

# Part 10 — Concept glossary

| Term | Meaning |
|---|---|
| **Semantic search** | Finding by meaning, not by matching words |
| **Embedding** | A list of numbers (here 384) representing the meaning of a text |
| **MiniLM (all-MiniLM-L6-v2)** | A small sentence-embedding model |
| **Transformers.js** | A library that runs such models in the browser |
| **Cosine similarity / dot product** | The score for how close two embeddings are |
| **RAG** | Retrieval-augmented generation: retrieve relevant documents, then have an LLM answer using only those |
| **LLM** | Large language model; here Claude Haiku 4.5 |
| **Persona** | The audience (student, parent, educator) that decides what is shown |
| **CDN** | Content delivery network; a public server that hosts libraries (jsDelivr) |
| **CORS** | Browser rules about which origins may call a server |
| **XSS** | Injecting script into a page; prevented by escaping |
| **IIFE** | Function that runs immediately and keeps its variables private |
| **Promise / async / await** | Tools for code that waits for something (network, files) |
| **Flexbox / Grid** | One-dimensional and two-dimensional CSS layout systems |
| **Media query** | A CSS rule that applies only at certain screen sizes |
| **Viewport meta tag** | Tells phones to use the real screen width |
| **Semantic HTML** | Elements chosen for meaning (`article`, `nav`) rather than looks |
| **Graceful degradation** | Still providing a useful result when part of the system fails |

# Part 11 — Self-test questions

1. Why does the search run in the browser, while the AI answer is made on the server?
2. What would break if the browser used `normalize: false` but the index was built with `normalize: true`?
3. Why must `esc()` run before the markdown-to-HTML replacements?
4. What does `Promise.all` buy you in `runSearch()`?
5. What is the difference between `display: none` and the `.visually-hidden` class?
6. How does the CSS-only dropdown work on both hover and keyboard focus?
7. Why is `max-width: 600px` placed *after* the base rules in `layout.css`?
8. What do `scroll-snap-type` and `flex: 0 0 min(300px, 70%)` do on the carousel?
9. Why does the viewport meta tag matter?
10. What attack does the `/^(yes|exh|ste|doc)-\d{3}$/` check help prevent, and why is the persona filter repeated in PHP?
11. What happens if the Transformers.js CDN is unreachable?
12. Name two reasons an exhibit card might show a grey placeholder instead of a photo.
13. Which parts of the navigation are generated, and how do you regenerate them?
14. Why does a query about a *standard* sometimes return an *exhibit*?

**Short answers.** (1) Simmons has no Node, so the browser runs the model; PHP keeps the API key secret. (2) Dot product would no longer equal cosine similarity, so rankings would be skewed by vector length. (3) Otherwise the generated tags would be escaped and shown as text. (4) Downloads the index and library at the same time. (5) The first removes the element from layout and from screen readers; the second hides it visually only. (6) `li:hover > .sub` and `li:focus-within > .sub` both set `display: block`. (7) Equal specificity resolves in favour of later rules. (8) Cards click into position as you scroll, and each card is the smaller of 300 px or 70% of the width. (9) Without it phones render at about 980 px wide and shrink the page. (10) Tampered IDs; the browser is not trusted. (11) `serverFallback()` runs keyword search on the server. (12) No image file named after the URL's last segment, or it failed to load (`onerror`). (13) The navigation between the NAV markers; run `python3 scripts/build_nav.py`. (14) The exhibit's embedded text lists its matched standard and YES activity.
