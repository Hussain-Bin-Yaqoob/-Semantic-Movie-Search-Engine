/**
 * app.js
 * ──────────────────────────────────────────────
 * SemanticSearch.js — UI Controller
 * Wires together the DOM, EmbeddingsEngine, and MOVIES data.
 * ──────────────────────────────────────────────
 */

(function () {
  // ── DOM refs ──────────────────────────────────
  const queryEl      = document.getElementById('query');
  const searchBtn    = document.getElementById('searchBtn');
  const statusEl     = document.getElementById('status');
  const resultsEl    = document.getElementById('results');
  const cardsEl      = document.getElementById('cards');
  const countEl      = document.getElementById('results-count');
  const chips        = document.querySelectorAll('.chip');

  // ── Init engine ───────────────────────────────
  try {
    EmbeddingsEngine.init(MOVIES);
  } catch (e) {
    showStatus('Failed to initialize embeddings engine.', 'error');
    return;
  }

  // ── Event listeners ───────────────────────────
  searchBtn.addEventListener('click', runSearch);

  queryEl.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      runSearch();
    }
  });

  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      queryEl.value = chip.dataset.q;
      queryEl.focus();
      runSearch();
    });
  });

  // ── Search logic ──────────────────────────────
  function runSearch() {
    const query = queryEl.value.trim();
    if (!query) {
      showStatus('Please type something to search for.', 'info');
      return;
    }

    // Show thinking state
    showStatus('Embedding query and computing similarities…', 'info');
    resultsEl.classList.add('hidden');

    // Use setTimeout to let the browser repaint before CPU work
    setTimeout(() => {
      try {
        const startTime = performance.now();
        const results   = EmbeddingsEngine.search(query, 6);
        const elapsed   = (performance.now() - startTime).toFixed(1);

        hideStatus();

        if (results.length === 0) {
          showStatus('No semantic matches found. Try different words.', 'error');
          return;
        }

        renderResults(results, elapsed);
      } catch (err) {
        showStatus('Search error: ' + err.message, 'error');
      }
    }, 60);
  }

  // ── Render results ────────────────────────────
  function renderResults(results, elapsed) {
    cardsEl.innerHTML = '';

    results.forEach(({ movie, score }) => {
      const pct   = Math.round(score * 100);
      const card  = document.createElement('div');
      card.className = 'card';
      card.innerHTML = `
        <div>
          <div class="card-title">${escapeHTML(movie.title)}</div>
          <div class="card-year">${movie.year}</div>
          <div class="card-genre">${escapeHTML(movie.genre)}</div>
        </div>
        <div class="card-score">
          <div class="score-value">${pct}<span style="font-size:0.7rem;color:var(--text-dim)">%</span></div>
          <div class="score-label">match</div>
          <div class="score-bar">
            <div class="score-fill" style="width: 0%"></div>
          </div>
        </div>
        <div class="card-description">${escapeHTML(movie.description)}</div>
      `;
      cardsEl.appendChild(card);

      // Animate bar after paint
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          const fill = card.querySelector('.score-fill');
          if (fill) fill.style.width = pct + '%';
        });
      });
    });

    countEl.textContent = results.length;
    resultsEl.classList.remove('hidden');

    console.log(`[SemanticSearch.js] Search completed in ${elapsed}ms`);
  }

  // ── Helpers ────────────────────────────────────
  function showStatus(msg, type = 'info') {
    statusEl.textContent = msg;
    statusEl.className   = 'status' + (type === 'error' ? ' error' : '');
    statusEl.classList.remove('hidden');
  }

  function hideStatus() {
    statusEl.classList.add('hidden');
  }

  function escapeHTML(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

})();
