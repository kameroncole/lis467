# Demo Video Script — Vector Search & Semantic Indexing

Target length: ~6-8 minutes. Record screen + voice (QuickTime/OBS). Have the
PowerPoint deck open for the first ~3 minutes, then switch to terminal/browser.

---

## 1. Slide intro (talking over PowerPoint, ~2 min)

**Say:**
> "Today I'm presenting Vector Search and Semantic Indexing in full-stack
> apps. Traditional databases — relational or document-based — retrieve data
> by exact matches: a SQL `WHERE` clause, a Mongo `$regex`. But modern AI
> applications need to search by *meaning*, not exact words. That's where
> vector embeddings and cosine similarity come in."

**Say (Node.js intro):**
> "Quick grounding before the demo: Node.js is basically a runtime that lets
> JavaScript run outside the browser — on a server — so the same language
> you'd use for a webpage's front end can also read files, talk to a
> database, and serve API responses. In this project, that's exactly what's
> happening: `scripts/buildIndex.js` is a plain Node script that reads
> `data/documents.json` off disk and writes `index.json`, and `src/server.js`
> (started with `npm start`) is a small Node/Express server handling the
> search requests the browser sends it."

Walk through slides: concept → why it matters → architecture diagram →
where this fits in a full stack (Node.js backend, JSON documents, embedding
model, vector index).

**Say (transition to demo):**
> "Let's see this in action with a small Node.js app I built. It has 16
> documents on different topics, and we'll compare keyword search against
> semantic search on the same query."

## 2. Show the dataset (~30 sec)

Open `data/documents.json` in the editor. Scroll through a few entries.

**Say:**
> "Here's our document collection — library science, computer science,
> history, cooking, gardening topics. Just plain JSON, no special format."

## 3. Show the indexing step (~1 min)

Open `scripts/buildIndex.js` and `src/embeddings.js` briefly.

**Say:**
> "To make these searchable by meaning, each document gets converted into a
> 384-number vector using a local embedding model — all-MiniLM-L6-v2, running
> right in Node.js via transformers.js. No API key, no cloud call. This
> vector captures the semantic content of the text."

Run in terminal (if not already built):
```bash
npm run build-index
```

**Say:**
> "That produces index.json — same documents, but now each one carries its
> embedding vector alongside it."

## 4. Show the search logic (~1 min)

Open `src/vectorStore.js`.

**Say:**
> "At query time, we embed the user's search text the same way, then compute
> cosine similarity between the query vector and every document vector.
> Since our vectors are normalized, that's just a dot product. Sort by score,
> take the top K — that's the whole algorithm. Compare that to keyword
> search right next to it, which is just counting substring matches."

## 5. Show how the front end wires up (~45 sec)

Open `public/index.html` and `public/app.js` side by side.

**Say:**
> "On the front end, `index.html` is just a static page — a search box and
> two result columns, one for semantic results and one for keyword results.
> Down at the bottom of the `<body>`, there's a single line:
> `<script src="app.js"></script>`. That tells the browser to download and
> run `app.js` after the page's HTML has loaded, which is why the script tag
> is placed at the end — it guarantees the `search-form` and result
> `<ol>` elements already exist in the DOM before `app.js` tries to grab them
> with `document.getElementById`.
>
> `app.js` listens for the form's `submit` event, reads whatever the user
> typed, and calls `fetch('/api/search?q=...')` — that's a request back to
> our own Node/Express server. `src/server.js` has that exact route defined;
> it embeds the query, runs `semanticSearch` and `keywordSearch` from
> `vectorStore.js`, and responds with JSON. `app.js` then takes that JSON and
> renders it into the two `<ol>` lists with `renderResults`. So the whole
> round trip is: HTML loads → `app.js` runs → user submits a query → fetch
> hits the Node server → Node returns JSON → `app.js` updates the DOM. No
> page reload, no frameworks — just the browser's built-in `fetch` talking to
> our Express API."

## 6. Live demo in the browser (~2-3 min) — the core "wow" moment

Run:
```bash
npm start
```
Open `http://localhost:3000`.

**Query 1 — weak keyword overlap:**
Type: `organizing books so people can find them`

**Say:**
> "Notice this query shares almost no words with any document title. Watch
> what keyword search returns on the right — [read the irrelevant result,
> e.g. French Pastry]. Now look at semantic search on the left — it correctly
> surfaces 'Cataloging and Classification in Libraries,' because the *meaning*
> of the query matches, even though the words don't."

**Query 2 — reinforce the pattern:**
Type: `decomposing organic matter to feed plants`

> **Note:** an earlier draft of this script used `turning food scraps into
> soil`, but that phrasing literally contains the words "scraps," "into,"
> and "soil" from the composting document's text — so keyword search found
> it too, undercutting the contrast. This replacement query shares no
> meaningful words with the target document.

**Say:**
> "Same pattern — semantic search finds 'Composting for Beginners' instantly,
> ranked #1. Keyword search, on the other hand, is swamped with false
> positives: every one of its top 5 results — machine learning, French
> pastry, the Roman Empire, medieval castles, database normalization — ties
> at a 'perfect' score of 1.000. That's because they all happen to contain
> the word 'to,' and naive substring matching can't tell a meaningful match
> from a stopword accident. The composting article isn't even in the top 5."

**Query 3 (optional) — show where keyword search *does* work, for balance:**
Type: `machine learning`

**Say:**
> "When the query word appears literally in the text, both approaches find
> it — keyword search isn't useless, it's just blind to synonyms, paraphrase,
> and conceptual similarity. That's the gap semantic search fills."

## 7. Wrap-up / real-world connection (~30-45 sec, back to slides or camera)

**Say:**
> "In production, you wouldn't loop over every document — you'd use an
> approximate nearest-neighbor index like HNSW, available in MongoDB Atlas
> Vector Search or PostgreSQL's pgvector extension. And this retrieval step
> is exactly what powers retrieval-augmented generation — RAG — where an LLM
> answers questions grounded in your own documents instead of just its
> training data. That's the bridge between full-stack database skills and
> modern AI application architecture."

**Closing line:**
> "Full code is in the repo — thanks for watching."

---

## Recording checklist

- [ ] Close unrelated browser tabs/terminal history before recording
- [ ] Pre-run `npm run build-index` once before recording (model download can
      take a minute on first run — don't do this live)
- [ ] Increase terminal/editor font size for screen recording legibility
- [ ] Test both demo queries beforehand to confirm current result ordering
- [ ] Keep `npm start` running in one terminal tab throughout the demo
