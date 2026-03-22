# [SemanticSearch.js] — Find Movies By Meaning

> A zero-dependency semantic search engine built entirely in vanilla JavaScript.  
> No backend. No API key. No npm. Just open `index.html` and search.

![SemanticSearch.js demo](https://img.shields.io/badge/demo-live-brightgreen?style=flat-square)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-yellow?style=flat-square&logo=javascript)
![License](https://img.shields.io/badge/license-MIT-blue?style=flat-square)
![Size](https://img.shields.io/badge/bundle_size-~12kb-lightgrey?style=flat-square)

---

## What is this?

Traditional search looks for exact keyword matches.  
**Semantic search** understands *meaning*.

Type `"lonely man in space"` → get **Interstellar**, **Gravity**, **Cast Away**.  
Type `"royal court betrayal"` → get **The Godfather**, **Game of Thrones**.

This project implements a complete TF-IDF embedding + cosine similarity engine in ~150 lines of plain JavaScript — no libraries, no build tools, no server.

---

## Live Demo

```
git clone https://github.com/yourusername/SemanticSearch.js
cd SemanticSearch.js
open index.html    # or just double-click it
```

---

## How It Works

```
Your Query
    │
    ▼
┌─────────────────────────────┐
│  1. Tokenize & Normalize    │  lowercase, remove stopwords
│  2. Compute TF-IDF Vector   │  term freq × inverse doc freq
│  3. L2 Normalize            │  scale vector to unit length
└─────────────────────────────┘
    │
    ▼  Cosine Similarity  ──────────────────────────────┐
                                                        │
    ┌──────────────────────────────────────────────┐    │
    │  Pre-computed Movie Vectors (from corpus)    │◄───┘
    │  [Matrix vec] [Inception vec] [Her vec] ...  │
    └──────────────────────────────────────────────┘
    │
    ▼
Ranked Results sorted by semantic closeness
```

### Key Concepts

| Concept | What it does |
|---|---|
| **TF (Term Frequency)** | How often a word appears in a document |
| **IDF (Inverse Document Frequency)** | Penalizes words that appear in every doc (common = less meaningful) |
| **TF-IDF** | Reward rare, document-specific words |
| **Cosine Similarity** | Measures angle between two vectors — 1.0 = identical meaning, 0.0 = unrelated |

---

## Project Structure

```
SemanticSearch.js/
├── index.html      # UI shell
├── style.css       # Dark editorial design
├── data.js         # Movie dataset (20 films with rich descriptions)
├── embeddings.js   # Core TF-IDF + cosine similarity engine
├── app.js          # UI wiring & event logic
└── README.md       # This file
```

---

## Extending It

### Add your own documents
Edit `data.js` — just add objects with `title`, `description`, and any extra fields:
```js
{
  id: 21,
  title: "Dune",
  year: 2021,
  genre: "Sci-Fi / Epic",
  description: "A young nobleman travels to a desert planet..."
}
```

### Use a real embedding model
Swap out `EmbeddingsEngine` with a call to OpenAI's `text-embedding-ada-002` or a local model via [Transformers.js](https://github.com/xenova/transformers.js) for dramatically better semantic quality.

### Search your own data
Replace movies with anything: articles, products, recipes, notes. The engine is domain-agnostic.

---

## What You'll Learn

- How TF-IDF vectorization works under the hood  
- How cosine similarity measures semantic relatedness  
- Why embeddings are powerful even without deep learning  
- How to build a full search system without any dependencies  

---

## Limitations

- TF-IDF doesn't understand synonyms (`"ocean"` ≠ `"sea"` without both words in training)  
- No handling of multi-lingual text  
- Best results with descriptive queries (more words = better vector)  
- For production semantic search, use transformer-based embeddings (OpenAI, Cohere, etc.)  

---

## Tech Stack

- **Vanilla JavaScript (ES6)** — no frameworks, no build step  
- **HTML5 + CSS3** — semantic markup, CSS variables, keyframe animations  
- **Google Fonts** — Syne (display) + DM Mono (monospace)  

---

## License

MIT — use it, fork it, learn from it.

---

*Built to understand embeddings from first principles.*
