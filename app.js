/**
 * CineMatch v2 — Main Application
 * Real movie posters · Bollywood · Tollywood · Hollywood · K-Drama
 * Recommendation engines: Content-Based & Collaborative Filtering
 */

// ── TMDB Configuration ─────────────────────────────────────────────────────
// Get a FREE key at https://www.themoviedb.org/settings/api
// Your key is stored in localStorage under 'cinematch_tmdb_key'
const TMDB_DEFAULT_KEY = '8265bd1679663a7ea12ac168da84d2e8';
const TMDB_IMG_BASE    = 'https://image.tmdb.org/t/p/w500';
const POSTER_CACHE_TTL = 7 * 24 * 60 * 60 * 1000; // 7 days in ms

function getTmdbKey() {
  return localStorage.getItem('cinematch_tmdb_key') || TMDB_DEFAULT_KEY;
}

// ── App State ──────────────────────────────────────────────────────────────
const AppState = {
  userRatings:    {},       // { movieId: 1-5 }
  activeEngine:   'content',
  activeIndustry: 'All',
  activeGenre:    'All',
  searchQuery:    '',
  modalMovieId:   null,
  postersLoaded:  0,
};

// ── Utilities ──────────────────────────────────────────────────────────────
const $  = id  => document.getElementById(id);
const el = (tag, cls, html = '') => {
  const e = document.createElement(tag);
  if (cls)  e.className = cls;
  if (html) e.innerHTML = html;
  return e;
};

function formatVotes(n) {
  if (n >= 1e6) return (n / 1e6).toFixed(1) + 'M';
  if (n >= 1e3) return (n / 1e3).toFixed(0) + 'K';
  return n;
}

function getMovieEmoji(movie) {
  const g = movie.genres;
  if (movie.industry === 'Bollywood') return '🎪';
  if (movie.industry === 'Tollywood') return '🏔️';
  if (movie.industry === 'Korean' && movie.isTV) return '📺';
  if (movie.industry === 'Korean') return '🇰🇷';
  if (g.includes('Animation')) return '🎨';
  if (g.includes('Horror'))    return '👻';
  if (g.includes('Sci-Fi'))    return '🚀';
  if (g.includes('Romance'))   return '💕';
  if (g.includes('War'))       return '⚔️';
  if (g.includes('Music'))     return '🎵';
  if (g.includes('Comedy'))    return '😄';
  if (g.includes('Crime'))     return '🔫';
  if (g.includes('Fantasy'))   return '🧙';
  if (g.includes('Biography')) return '📖';
  if (g.includes('History'))   return '🏛️';
  return '🎬';
}

const INDUSTRY_ICONS = {
  All:       '🌍',
  Hollywood: '🎬',
  Bollywood: '🎪',
  Tollywood: '🏔️',
  Korean:    '🇰🇷',
};

function showToast(msg, icon = '⭐') {
  const container = $('toast-container');
  const toast = el('div', 'toast', `<span>${icon}</span> ${msg}`);
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3200);
}

function persistRatings() {
  localStorage.setItem('cinematch_ratings_v2', JSON.stringify(AppState.userRatings));
}

function loadRatings() {
  try {
    const saved = localStorage.getItem('cinematch_ratings_v2');
    if (saved) AppState.userRatings = JSON.parse(saved);
  } catch { AppState.userRatings = {}; }
}

// ── TMDB Poster Fetching ────────────────────────────────────────────────────
async function fetchPosterUrl(movie) {
  const cacheKey = `cinematch_poster_v3_${movie.isTV ? 'tv' : 'movie'}_${movie.tmdbId || movie.id}`;
  const cached   = localStorage.getItem(cacheKey);

  if (cached) {
    try {
      const { url, ts } = JSON.parse(cached);
      if (Date.now() - ts < POSTER_CACHE_TTL) return url;
    } catch { /* ignore */ }
  }

  const key  = getTmdbKey();
  const type = movie.isTV ? 'tv' : 'movie';

  // ── Step 1: Try direct tmdbId lookup ────────────────────────
  if (movie.tmdbId) {
    try {
      const res = await fetch(
        `https://api.themoviedb.org/3/${type}/${movie.tmdbId}?api_key=${key}`,
        { signal: AbortSignal.timeout(6000) }
      );
      if (res.ok) {
        const data = await res.json();
        const url  = data.poster_path ? TMDB_IMG_BASE + data.poster_path : null;
        if (url) {
          localStorage.setItem(cacheKey, JSON.stringify({ url, ts: Date.now() }));
          return url;
        }
      }
    } catch { /* fall through to search */ }
  }

  // ── Step 2: Fallback — search by title + year ────────────────
  try {
    const query    = encodeURIComponent(movie.title);
    const endpoint = movie.isTV ? 'search/tv' : 'search/movie';
    const yearParam = movie.isTV ? '' : `&year=${movie.year}`;
    const res = await fetch(
      `https://api.themoviedb.org/3/${endpoint}?api_key=${key}&query=${query}${yearParam}&include_adult=false`,
      { signal: AbortSignal.timeout(6000) }
    );
    if (res.ok) {
      const data    = await res.json();
      const results = (data.results || []).filter(r => r.poster_path);
      if (results.length > 0) {
        const url = TMDB_IMG_BASE + results[0].poster_path;
        localStorage.setItem(cacheKey, JSON.stringify({ url, ts: Date.now() }));
        return url;
      }
    }
  } catch { /* give up */ }

  // Cache null result to avoid hammering the API
  localStorage.setItem(cacheKey, JSON.stringify({ url: null, ts: Date.now() }));
  return null;
}

/** Inject a real poster image into every card showing this movie */
function injectPosterIntoCards(movie) {
  if (!movie.posterUrl) return;
  document.querySelectorAll(`[data-movie-id="${movie.id}"] .poster-gradient`).forEach(gradDiv => {
    if (gradDiv.querySelector('.poster-img')) return; // already injected

    const img = document.createElement('img');
    img.className = 'poster-img';
    img.src = movie.posterUrl;
    img.alt = movie.title + ' movie poster';
    img.loading = 'lazy';

    img.onload  = () => img.classList.add('loaded');
    img.onerror = () => img.remove();

    gradDiv.appendChild(img);
  });
}

/** Load all posters asynchronously in batches — non-blocking */
async function initPosters() {
  const BATCH = 10;
  let loaded = 0;

  for (let i = 0; i < MOVIES.length; i += BATCH) {
    const batch = MOVIES.slice(i, i + BATCH);
    await Promise.all(batch.map(async movie => {
      const url = await fetchPosterUrl(movie);
      if (url) {
        movie.posterUrl = url;
        injectPosterIntoCards(movie);
        loaded++;
        AppState.postersLoaded = loaded;
        updatePosterStatus();
      }
    }));
    // Small pause between batches to be rate-limit friendly
    if (i + BATCH < MOVIES.length) {
      await new Promise(r => setTimeout(r, 120));
    }
  }
  updatePosterStatus();
}

function updatePosterStatus() {
  const el = $('poster-status');
  if (!el) return;
  const total = AppState.postersLoaded;
  const all   = MOVIES.length;
  if (total === 0) {
    el.innerHTML = '';
    return;
  }
  el.innerHTML = total < all
    ? `<span class="dot"></span> Loading posters… ${total}/${all}`
    : `<span class="dot"></span> ${all} movie posters loaded`;
}

// ── Stats ──────────────────────────────────────────────────────────────────
function updateStats() {
  const rated  = Object.keys(AppState.userRatings).length;
  const avgRaw = rated > 0
    ? Object.values(AppState.userRatings).reduce((s, v) => s + v, 0) / rated
    : 0;

  $('stat-rated').textContent  = rated;
  $('stat-avg').textContent    = rated > 0 ? avgRaw.toFixed(1) : '—';
  $('stat-total').textContent  = MOVIES.length;
  $('ratings-count').innerHTML = `<strong>${rated}</strong> rated`;
}

// ── Industry Filter ─────────────────────────────────────────────────────────
function renderIndustryFilter() {
  const container = $('industry-filter');
  container.innerHTML = '';

  ['All', ...ALL_INDUSTRIES].forEach(ind => {
    const active = AppState.activeIndustry === ind;
    const activeClass = active
      ? (ind === 'All' ? 'active-all' : `active-${ind.toLowerCase()}`)
      : '';
    const btn = el('button', `industry-btn ${activeClass}`.trim(),
      `${INDUSTRY_ICONS[ind] || '🎬'} ${ind === 'Korean' ? 'Korean / K-Drama' : ind}`
    );
    btn.addEventListener('click', () => {
      AppState.activeIndustry = ind;
      AppState.activeGenre = 'All'; // reset genre on industry switch
      renderIndustryFilter();
      renderGenrePills();
      renderMovieGrid();
    });
    container.appendChild(btn);
  });
}

// ── Genre Filter Pills ─────────────────────────────────────────────────────
function renderGenrePills() {
  const container = $('genre-pills');

  // Compute which genres are available under the current industry filter
  let sourceMovies = MOVIES;
  if (AppState.activeIndustry !== 'All') {
    sourceMovies = MOVIES.filter(m => m.industry === AppState.activeIndustry);
  }
  const availGenres = [...new Set(sourceMovies.flatMap(m => m.genres))].sort();

  container.innerHTML = '';
  ['All', ...availGenres].forEach(g => {
    const pill = el('button', `genre-pill${g === AppState.activeGenre ? ' active' : ''}`, g);
    pill.addEventListener('click', () => {
      AppState.activeGenre = g;
      renderGenrePills();
      renderMovieGrid();
    });
    container.appendChild(pill);
  });
}

// ── Movie Card ─────────────────────────────────────────────────────────────
function createMovieCard(movie, isRec = false, recData = null) {
  const card       = el('div', `movie-card${isRec ? ' rec-card' : ''}`);
  const userRating = AppState.userRatings[movie.id] || 0;

  card.dataset.movieId = movie.id;

  // ── Poster ──────────────────────────────────────────────────
  const poster = el('div', 'movie-poster');

  // Gradient placeholder (always present as fallback)
  const grad = el('div', 'poster-gradient');
  grad.style.background = `linear-gradient(135deg, ${movie.color[0]}, ${movie.color[1]})`;
  grad.innerHTML = `<span style="filter:drop-shadow(0 2px 8px rgba(0,0,0,0.5));position:relative;z-index:1">${getMovieEmoji(movie)}</span>`;

  // Industry badge
  const indBadge = el('div', `industry-badge ${movie.industry}`, movie.industry === 'Korean' ? (movie.isTV ? '📺 K-Drama' : '🇰🇷 Korean') : movie.industry);
  poster.appendChild(grad);
  poster.appendChild(indBadge);

  // Real poster image if already fetched
  if (movie.posterUrl) {
    const img = document.createElement('img');
    img.className = 'poster-img';
    img.src = movie.posterUrl;
    img.alt = movie.title + ' poster';
    img.loading = 'lazy';
    img.onload  = () => img.classList.add('loaded');
    img.onerror = () => img.remove();
    grad.appendChild(img);
  }

  // TV badge
  if (movie.isTV) {
    poster.appendChild(el('div', 'tv-badge', '▶ Series'));
  }

  // Overlay + rating badge
  const overlay = el('div', 'poster-overlay');
  const ratingBadge = el('div', 'poster-rating', `⭐ ${movie.rating.toFixed(1)}`);

  poster.appendChild(overlay);
  poster.appendChild(ratingBadge);

  if (isRec) {
    const recBadge = el('div', 'rec-badge', '✨ Recommended');
    poster.appendChild(recBadge);
  }

  if (userRating > 0) {
    const userDisp = el('div', 'user-rating-display');
    userDisp.innerHTML = Array.from({ length: 5 }, (_, i) =>
      `<span class="star sm ${i < userRating ? 'filled' : ''}" style="font-size:0.75rem">★</span>`
    ).join('');
    poster.appendChild(userDisp);
  }

  // ── Card Body ─────────────────────────────────────────────
  const body  = el('div', 'card-body');
  const title = el('div', 'card-title', movie.title);
  const meta  = el('div', 'card-meta', `${movie.year} · ${movie.director.split(' ').slice(-1)[0]}`);

  const genres = el('div', 'card-genres');
  movie.genres.slice(0, 3).forEach(g => genres.appendChild(el('span', 'card-genre-tag', g)));

  body.appendChild(title);
  body.appendChild(meta);

  if (isRec && recData) {
    body.appendChild(el('div', 'rec-reason', `💡 ${recData.reason}`));
    const bar  = el('div', 'match-score-bar');
    const fill = el('div', 'match-score-fill');
    fill.style.width = `${Math.min(Math.max(recData.score, 0), 1) * 100}%`;
    bar.appendChild(fill);
    body.appendChild(bar);
  }

  body.appendChild(genres);
  card.appendChild(poster);
  card.appendChild(body);
  card.addEventListener('click', () => openModal(movie.id));
  return card;
}

// ── Recommendations ────────────────────────────────────────────────────────
function renderRecommendations() {
  const grid          = $('rec-grid');
  const infoEl        = $('rec-info');
  const similarUsersEl = $('similar-users');
  grid.innerHTML      = '';
  similarUsersEl.innerHTML = '';

  let results = [];

  if (AppState.activeEngine === 'content') {
    results = getContentRecommendations(AppState.userRatings, MOVIES, 8);
    infoEl.textContent = 'Content-Based: We built a taste profile from your rated movies using cosine similarity across genre, era, and popularity features.';
    similarUsersEl.style.display = 'none';
  } else {
    results = getCollaborativeRecommendations(AppState.userRatings, SYNTHETIC_USERS, MOVIES, 8);

    const simUsers = getSimilarUsers(AppState.userRatings, SYNTHETIC_USERS);
    if (simUsers.some(u => u.similarity > 0)) {
      similarUsersEl.style.display = 'flex';
      simUsers.forEach(({ user, similarity }) => {
        const sim  = Math.max(0, similarity);
        const chip = el('div', `user-chip${similarity > 0.3 ? ' highlighted' : ''}`);
        chip.innerHTML = `
          <span>${user.avatar}</span>
          <span>${user.name}</span>
          <div class="similarity-bar"><div class="sim-fill" style="width:${sim * 100}%"></div></div>
          <span style="color:var(--text-muted);font-size:0.65rem">${(sim * 100).toFixed(0)}%</span>
        `;
        similarUsersEl.appendChild(chip);
      });
      infoEl.textContent = 'Collaborative: Found your cinematic twins across Hollywood, Bollywood, Tollywood & K-Drama — surfacing what they loved that you haven\'t seen yet.';
    } else {
      similarUsersEl.style.display = 'none';
      infoEl.textContent = 'Rate a few movies to unlock collaborative filtering!';
    }
  }

  if (results.length === 0) {
    const empty = el('div', 'empty-state');
    empty.innerHTML = `
      <div class="emoji">🎬</div>
      <h3>Rate some movies first!</h3>
      <p>Click any movie below and give it a star rating.<br>Your personalized recommendations will appear here.</p>
    `;
    grid.appendChild(empty);
    return;
  }

  results.forEach(r => {
    const card = createMovieCard(r.movie, true, r);
    grid.appendChild(card);
  });
}

// ── Movie Grid ─────────────────────────────────────────────────────────────
function renderMovieGrid() {
  const grid = $('movie-grid');
  grid.innerHTML = '';

  let filtered = [...MOVIES];

  // Industry filter
  if (AppState.activeIndustry !== 'All') {
    filtered = filtered.filter(m => m.industry === AppState.activeIndustry);
  }

  // Genre filter
  if (AppState.activeGenre !== 'All') {
    filtered = filtered.filter(m => m.genres.includes(AppState.activeGenre));
  }

  // Search filter (title, director, cast, genre, industry)
  if (AppState.searchQuery) {
    const q = AppState.searchQuery.toLowerCase();
    filtered = filtered.filter(m =>
      m.title.toLowerCase().includes(q) ||
      m.director.toLowerCase().includes(q) ||
      m.industry.toLowerCase().includes(q) ||
      m.genres.some(g => g.toLowerCase().includes(q)) ||
      m.cast.some(c => c.toLowerCase().includes(q)) ||
      String(m.year).includes(q)
    );
  }

  // Update result count
  const countEl = $('result-count');
  if (countEl) {
    countEl.textContent = filtered.length === MOVIES.length
      ? `${filtered.length} movies`
      : `${filtered.length} of ${MOVIES.length} movies`;
  }

  if (filtered.length === 0) {
    const empty = el('div', 'empty-state');
    empty.style.gridColumn = '1 / -1';
    empty.innerHTML = `<div class="emoji">🔍</div><h3>No movies found</h3><p>Try a different search term, genre, or industry filter.</p>`;
    grid.appendChild(empty);
    return;
  }

  filtered.forEach(m => grid.appendChild(createMovieCard(m)));
}

// ── Modal ──────────────────────────────────────────────────────────────────
const STAR_LABELS = {
  1: 'Awful — not for me',
  2: 'Below average',
  3: 'It was okay',
  4: 'Really enjoyed it!',
  5: 'Masterpiece! 🏆'
};

function openModal(movieId) {
  const movie = MOVIES.find(m => m.id === movieId);
  if (!movie) return;
  AppState.modalMovieId = movieId;

  const userRating = AppState.userRatings[movieId] || 0;

  // Poster
  const posterEl = $('modal-poster');
  posterEl.style.background = `linear-gradient(135deg, ${movie.color[0]}, ${movie.color[1]})`;
  $('modal-poster-emoji').textContent = getMovieEmoji(movie);

  // Inject real poster into modal if available
  const existingImg = posterEl.querySelector('.poster-img');
  if (existingImg) existingImg.remove();
  if (movie.posterUrl) {
    const img = document.createElement('img');
    img.className = 'poster-img';
    img.src = movie.posterUrl;
    img.alt = movie.title;
    img.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:1;';
    img.onload  = () => { img.style.opacity = '1'; };
    img.style.opacity = '0';
    img.style.transition = 'opacity 0.4s ease';
    img.onerror = () => img.remove();
    posterEl.insertBefore(img, posterEl.firstChild);
  }

  // Info
  $('modal-title').textContent = movie.title;
  $('modal-meta').innerHTML    = `<span>${movie.year}</span> · ${movie.isTV ? '📺 Series' : '🎬 Film'} · <span>${movie.director}</span> · <span class="industry-badge ${movie.industry}" style="position:static;display:inline;font-size:0.7rem;padding:0.15rem 0.5rem">${movie.industry}${movie.isTV ? ' / K-Drama' : ''}</span>`;
  $('modal-description').textContent = movie.description;
  $('modal-score').textContent  = movie.rating.toFixed(1);
  $('modal-votes').innerHTML    = `<strong>${formatVotes(movie.votes)}</strong> votes`;

  // Genres
  $('modal-genres').innerHTML = movie.genres.map(g => `<span class="modal-genre-tag">${g}</span>`).join('');

  // Cast
  $('modal-cast-list').innerHTML = movie.cast.map(c => `<span class="cast-chip">${c}</span>`).join('');

  // Stars
  updateModalStars(userRating);
  $('modal-rating-label').textContent = userRating > 0 ? STAR_LABELS[userRating] : 'Click to rate';
  const clearBtn = $('modal-clear-btn');
  if (userRating > 0) clearBtn.classList.add('visible');
  else clearBtn.classList.remove('visible');

  $('modal-backdrop').classList.add('open');
  $('modal-backdrop').setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  $('modal-backdrop').classList.remove('open');
  $('modal-backdrop').setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  AppState.modalMovieId = null;
}

function updateModalStars(rating) {
  document.querySelectorAll('#modal-stars .star').forEach((s, i) => {
    s.classList.toggle('filled', i < rating);
  });
}

function setupModalStars() {
  const container = $('modal-stars');
  container.innerHTML = '';
  for (let i = 1; i <= 5; i++) {
    const star = el('span', 'star', '★');
    star.dataset.value = i;

    star.addEventListener('mouseenter', () => {
      document.querySelectorAll('#modal-stars .star').forEach((s, idx) => {
        s.classList.toggle('filled', idx < i);
      });
      $('modal-rating-label').textContent = STAR_LABELS[i];
    });

    star.addEventListener('mouseleave', () => {
      const cur = AppState.userRatings[AppState.modalMovieId] || 0;
      updateModalStars(cur);
      $('modal-rating-label').textContent = cur > 0 ? STAR_LABELS[cur] : 'Click to rate';
    });

    star.addEventListener('click', () => {
      const movieId = AppState.modalMovieId;
      AppState.userRatings[movieId] = i;
      persistRatings();
      updateModalStars(i);
      $('modal-rating-label').textContent = STAR_LABELS[i];
      $('modal-clear-btn').classList.add('visible');
      updateStats();
      renderRecommendations();
      renderMovieGrid();
      showToast(`Rated "${MOVIES.find(m => m.id === movieId)?.title}" ${i}/5`, '⭐');
    });

    container.appendChild(star);
  }
}

// ── Engine Tabs ────────────────────────────────────────────────────────────
function setupEngineTabs() {
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      AppState.activeEngine = btn.dataset.engine;
      document.querySelectorAll('.tab-btn').forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      renderRecommendations();
    });
  });
}

// ── Init ───────────────────────────────────────────────────────────────────
function init() {
  loadRatings();

  // Search — debounced for performance
  let searchTimer;
  $('search-input').addEventListener('input', e => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      AppState.searchQuery = e.target.value.trim();
      AppState.activeGenre = 'All'; // reset genre when searching
      renderGenrePills();
      renderMovieGrid();
    }, 200);
  });

  // Clear search button
  $('search-clear')?.addEventListener('click', () => {
    $('search-input').value = '';
    AppState.searchQuery = '';
    renderMovieGrid();
  });

  // Modal close
  $('modal-backdrop').addEventListener('click', e => {
    if (e.target === $('modal-backdrop')) closeModal();
  });
  $('modal-close-btn').addEventListener('click', closeModal);

  // Clear rating
  $('modal-clear-btn').addEventListener('click', () => {
    const movieId = AppState.modalMovieId;
    delete AppState.userRatings[movieId];
    persistRatings();
    updateModalStars(0);
    $('modal-rating-label').textContent = 'Click to rate';
    $('modal-clear-btn').classList.remove('visible');
    updateStats();
    renderRecommendations();
    renderMovieGrid();
    showToast('Rating cleared', '🗑️');
  });

  // ESC to close any modal
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeModal();
      closeApiKeyModal();
    }
  });

  // ── API Key Modal ────────────────────────────────────────────────
  function openApiKeyModal() {
    const modal = $('api-key-modal');
    const input = $('api-key-input');
    const status = $('api-key-status');
    if (!modal) return;
    const saved = localStorage.getItem('cinematch_tmdb_key');
    input.value = saved || '';
    status.textContent = saved
      ? '✅ Custom key active — posters loading with your key.'
      : 'Using default shared key. Add your own for best results.';
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    setTimeout(() => input.focus(), 100);
  }

  function closeApiKeyModal() {
    const modal = $('api-key-modal');
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  }

  $('api-key-btn')?.addEventListener('click', openApiKeyModal);
  $('api-modal-close')?.addEventListener('click', closeApiKeyModal);
  $('api-key-modal')?.addEventListener('click', e => {
    if (e.target === $('api-key-modal')) closeApiKeyModal();
  });

  $('api-key-save')?.addEventListener('click', () => {
    const val = $('api-key-input').value.trim();
    if (val.length < 20) {
      $('api-key-status').textContent = '⚠️ Key looks too short. Check your TMDB key.';
      return;
    }
    localStorage.setItem('cinematch_tmdb_key', val);
    // Clear old poster cache so they reload with new key
    Object.keys(localStorage)
      .filter(k => k.startsWith('cinematch_poster'))
      .forEach(k => localStorage.removeItem(k));
    $('api-key-status').textContent = '✅ Key saved! Reloading posters…';
    setTimeout(() => {
      closeApiKeyModal();
      MOVIES.forEach(m => { delete m.posterUrl; });
      initPosters().catch(console.error);
      showToast('API key saved — fetching fresh posters!', '🔑');
    }, 800);
  });

  $('api-key-clear')?.addEventListener('click', () => {
    localStorage.removeItem('cinematch_tmdb_key');
    $('api-key-input').value = '';
    $('api-key-status').textContent = 'Reverted to default shared key.';
  });

  // Show key indicator in header if custom key is set
  const apiBtn = $('api-key-btn');
  if (apiBtn && localStorage.getItem('cinematch_tmdb_key')) {
    apiBtn.textContent = '🔑 My Key ✓';
    apiBtn.style.color = 'var(--accent)';
  }

  // Setup all interactive pieces
  setupEngineTabs();
  setupModalStars();

  // Initial renders
  renderIndustryFilter();
  renderGenrePills();
  renderRecommendations();
  renderMovieGrid();
  updateStats();

  // Async: fetch real posters (non-blocking, progressive enhancement)
  initPosters().catch(console.error);
}

document.addEventListener('DOMContentLoaded', init);
