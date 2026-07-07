/**
 * Content-Based Filtering Engine
 *
 * Strategy:
 *   1. Build a "user taste profile" as a weighted average of feature vectors
 *      of all movies the user has rated, weighted by the rating value.
 *   2. Score every un-rated movie by cosine similarity to that profile.
 *   3. Return the top-N highest scoring movies.
 */

/**
 * Compute cosine similarity between two equal-length numeric arrays.
 * Returns a value in [−1, 1], higher = more similar.
 */
function cosineSimilarity(vecA, vecB) {
  let dot = 0, magA = 0, magB = 0;
  for (let i = 0; i < vecA.length; i++) {
    dot  += vecA[i] * vecB[i];
    magA += vecA[i] * vecA[i];
    magB += vecB[i] * vecB[i];
  }
  const denom = Math.sqrt(magA) * Math.sqrt(magB);
  return denom === 0 ? 0 : dot / denom;
}

/**
 * Build a weighted user profile vector from rated movies.
 *
 * @param {Object} userRatings  - { movieId: rating (1–5) }
 * @param {Array}  allMovies    - full MOVIES array
 * @returns {Float64Array|null} profile vector, or null if no ratings
 */
function buildUserProfile(userRatings, allMovies) {
  const ratedIds = Object.keys(userRatings).map(Number);
  if (ratedIds.length === 0) return null;

  const ratedMovies = allMovies.filter(m => ratedIds.includes(m.id));
  if (ratedMovies.length === 0) return null;

  const vecLen = ratedMovies[0].vector.length;
  const profile = new Array(vecLen).fill(0);
  let totalWeight = 0;

  ratedMovies.forEach(movie => {
    const weight = userRatings[movie.id];   // 1–5
    totalWeight += weight;
    movie.vector.forEach((val, i) => { profile[i] += val * weight; });
  });

  // Normalize by total weight
  return profile.map(v => v / totalWeight);
}

/**
 * Get content-based recommendations.
 *
 * @param {Object} userRatings  - { movieId: rating }
 * @param {Array}  allMovies    - full MOVIES array
 * @param {number} topN         - how many results to return
 * @returns {Array} scored & sorted movies [ { movie, score, reason } ]
 */
function getContentRecommendations(userRatings, allMovies, topN = 8) {
  const profile = buildUserProfile(userRatings, allMovies);
  if (!profile) return [];

  const ratedIds = new Set(Object.keys(userRatings).map(Number));

  // Determine which genres the user likes most (for reason strings)
  const genreScores = {};
  Object.entries(userRatings).forEach(([id, rating]) => {
    const movie = allMovies.find(m => m.id === Number(id));
    if (!movie) return;
    movie.genres.forEach(g => {
      genreScores[g] = (genreScores[g] || 0) + rating;
    });
  });
  const topGenres = Object.entries(genreScores)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([g]) => g);

  const results = allMovies
    .filter(m => !ratedIds.has(m.id))
    .map(movie => {
      const score = cosineSimilarity(profile, movie.vector);
      // Explain recommendation
      const matchedGenres = movie.genres.filter(g => topGenres.includes(g));
      const reason = matchedGenres.length > 0
        ? `Matches your taste in ${matchedGenres.slice(0, 2).join(" & ")}`
        : `Similar style to movies you rated highly`;
      return { movie, score, reason };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, topN);

  return results;
}
