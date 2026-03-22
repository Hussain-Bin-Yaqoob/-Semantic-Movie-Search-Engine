/**
 * embeddings.js
 * ─────────────────────────────────────────────────────────────
 * SemanticSearch.js — Core Embeddings Engine
 *
 * This module implements a lightweight semantic search system
 * entirely in vanilla JavaScript — no backend, no API keys.
 *
 * Algorithm:
 *   1. Tokenize & normalize text (lowercase, remove stopwords)
 *   2. Build a global vocabulary from all documents
 *   3. Compute TF-IDF vectors for each document
 *   4. At query time: embed the query, compute cosine similarity
 *      against all document vectors, and return ranked results.
 *
 * Why TF-IDF?
 *   It's a classic, explainable embedding method. "Term Frequency–
 *   Inverse Document Frequency" rewards words that appear often
 *   in a document but rarely across the corpus — the heart of
 *   semantic distinctiveness.
 * ─────────────────────────────────────────────────────────────
 */

const EmbeddingsEngine = (() => {

  // ── Common English stopwords to ignore ──────────────────────
  const STOPWORDS = new Set([
    'a','an','the','and','or','but','in','on','at','to','for',
    'of','with','by','from','is','it','its','was','he','she',
    'they','we','you','i','this','that','his','her','their',
    'be','are','were','have','has','had','do','does','did',
    'will','would','could','should','may','might','not','no',
    'as','up','out','about','into','than','then','so','if',
    'after','before','when','while','who','which','what','how',
    'all','both','each','few','more','most','other','some',
    'such','through','during','between','against','over','under'
  ]);

  // ── Internal state ───────────────────────────────────────────
  let vocabulary  = [];   // sorted array of all unique terms
  let termIndex   = {};   // term → index in vocabulary
  let idfWeights  = [];   // idf[i] for term at vocabulary[i]
  let docVectors  = [];   // tfidf vector for each movie
  let initialized = false;

  /**
   * Tokenize: lowercase, split on non-alpha, remove stopwords/short tokens.
   */
  function tokenize(text) {
    return text
      .toLowerCase()
      .replace(/[^a-z\s]/g, ' ')
      .split(/\s+/)
      .filter(t => t.length > 2 && !STOPWORDS.has(t));
  }

  /**
   * Term Frequency: count occurrences normalized by doc length.
   */
  function computeTF(tokens) {
    const freq = {};
    tokens.forEach(t => { freq[t] = (freq[t] || 0) + 1; });
    const total = tokens.length || 1;
    Object.keys(freq).forEach(t => { freq[t] /= total; });
    return freq;
  }

  /**
   * Build vocabulary + IDF weights from all documents.
   */
  function buildCorpus(documents) {
    const N = documents.length;
    const df = {};  // document frequency per term

    const tokensList = documents.map(doc => {
      const tokens = tokenize(doc.title + ' ' + doc.description);
      tokens.forEach(t => { df[t] = (df[t] || 0) + 1; });
      return tokens;
    });

    // Vocabulary: all terms that appear at least once
    vocabulary = Object.keys(df).sort();
    vocabulary.forEach((t, i) => { termIndex[t] = i; });

    // IDF: log((N + 1) / (df + 1)) + 1  ← smoothed
    idfWeights = vocabulary.map(t => Math.log((N + 1) / (df[t] + 1)) + 1);

    return tokensList;
  }

  /**
   * Build TF-IDF vector for a given token list.
   */
  function buildVector(tokens) {
    const tf = computeTF(tokens);
    const vec = new Float32Array(vocabulary.length);
    Object.keys(tf).forEach(t => {
      const idx = termIndex[t];
      if (idx !== undefined) {
        vec[idx] = tf[t] * idfWeights[idx];
      }
    });
    return vec;
  }

  /**
   * Cosine similarity between two Float32Arrays.
   */
  function cosineSimilarity(a, b) {
    let dot = 0, normA = 0, normB = 0;
    for (let i = 0; i < a.length; i++) {
      dot   += a[i] * b[i];
      normA += a[i] * a[i];
      normB += b[i] * b[i];
    }
    if (normA === 0 || normB === 0) return 0;
    return dot / (Math.sqrt(normA) * Math.sqrt(normB));
  }

  /**
   * L2-normalize a vector in place.
   */
  function normalize(vec) {
    let norm = 0;
    for (let i = 0; i < vec.length; i++) norm += vec[i] * vec[i];
    norm = Math.sqrt(norm);
    if (norm > 0) for (let i = 0; i < vec.length; i++) vec[i] /= norm;
    return vec;
  }

  /**
   * Initialize: build corpus, compute and store all document vectors.
   * Call this once before searching.
   */
  function init(movies) {
    const tokensList = buildCorpus(movies);
    docVectors = tokensList.map(tokens => normalize(buildVector(tokens)));
    initialized = true;
    console.log(
      `[SemanticSearch.js] Initialized — vocab: ${vocabulary.length} terms, docs: ${movies.length}`
    );
  }

  /**
   * Search: embed query and rank all movies by cosine similarity.
   * Returns array of { movie, score } sorted descending.
   */
  function search(queryText, topK = 5) {
    if (!initialized) throw new Error('EmbeddingsEngine not initialized. Call init() first.');

    const queryTokens = tokenize(queryText);
    if (queryTokens.length === 0) return [];

    const queryVec = normalize(buildVector(queryTokens));

    const scores = MOVIES.map((movie, i) => ({
      movie,
      score: cosineSimilarity(queryVec, docVectors[i])
    }));

    return scores
      .filter(r => r.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, topK);
  }

  /**
   * Debug: return top terms in the vocabulary by IDF weight.
   * Useful for understanding what the model "thinks" is distinctive.
   */
  function topTermsByIDF(n = 20) {
    return vocabulary
      .map((t, i) => ({ term: t, idf: idfWeights[i] }))
      .sort((a, b) => b.idf - a.idf)
      .slice(0, n);
  }

  // Public API
  return { init, search, topTermsByIDF };

})();
