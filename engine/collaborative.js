/**
 * Collaborative Filtering Engine (User-Based)
 *
 * Strategy:
 *   1. Compute Pearson correlation between the active user's ratings
 *      and each synthetic user's ratings (on movies both have rated).
 *   2. Weight candidate movies by the sum of (similarity × rating)
 *      from all positively-correlated neighbours.
 *   3. Return top-N movies not yet rated by the active user.
 */

/**
 * Compute the Pearson correlation coefficient between two rating maps.
 * Only considers movies that both users have rated.
 *
 * @param {Object} ratingsA  - { movieId: rating }
 * @param {Object} ratingsB  - { movieId: rating }
 * @returns {number} Pearson r in [−1, 1], or 0 if insufficient overlap
 */
function pearsonCorrelation(ratingsA, ratingsB) {
  // Find mutually-rated movies
  const sharedIds = Object.keys(ratingsA).filter(id => id in ratingsB);
  const n = sharedIds.length;

  if (n < 2) return 0;  // not enough overlap

  const vA = sharedIds.map(id => ratingsA[id]);
  const vB = sharedIds.map(id => ratingsB[id]);

  const meanA = vA.reduce((s, v) => s + v, 0) / n;
  const meanB = vB.reduce((s, v) => s + v, 0) / n;

  let num = 0, denA = 0, denB = 0;
  for (let i = 0; i < n; i++) {
    const da = vA[i] - meanA;
    const db = vB[i] - meanB;
    num  += da * db;
    denA += da * da;
    denB += db * db;
  }

  const denom = Math.sqrt(denA) * Math.sqrt(denB);
  return denom === 0 ? 0 : num / denom;
}

/**
 * Rank synthetic users by their Pearson similarity to the active user.
 *
 * @param {Object} activeRatings   - { movieId: rating }
 * @param {Array}  syntheticUsers  - SYNTHETIC_USERS array
 * @returns {Array} [ { user, similarity } ] sorted desc by similarity
 */
function getSimilarUsers(activeRatings, syntheticUsers) {
  return syntheticUsers
    .map(user => ({
      user,
      similarity: pearsonCorrelation(activeRatings, user.ratings)
    }))
    .sort((a, b) => b.similarity - a.similarity);
}

/**
 * Get collaborative filtering recommendations.
 *
 * @param {Object} activeRatings   - { movieId: rating }
 * @param {Array}  syntheticUsers  - SYNTHETIC_USERS array
 * @param {Array}  allMovies       - full MOVIES array
 * @param {number} topN            - how many results
 * @returns {Array} [ { movie, score, reason, similarUser } ]
 */
function getCollaborativeRecommendations(activeRatings, syntheticUsers, allMovies, topN = 8) {
  if (Object.keys(activeRatings).length === 0) return [];

  const ratedIds = new Set(Object.keys(activeRatings).map(Number));
  const neighbours = getSimilarUsers(activeRatings, syntheticUsers)
    .filter(n => n.similarity > 0);   // only positively correlated neighbours

  if (neighbours.length === 0) return [];

  // Aggregate weighted scores for each candidate movie
  const movieScores = {}; // movieId → { weightedSum, weightSum, topNeighbour }

  neighbours.forEach(({ user, similarity }) => {
    Object.entries(user.ratings).forEach(([id, rating]) => {
      const movieId = Number(id);
      if (ratedIds.has(movieId)) return;  // skip already-rated

      if (!movieScores[movieId]) {
        movieScores[movieId] = { weightedSum: 0, weightSum: 0, topNeighbour: user };
      }
      movieScores[movieId].weightedSum += similarity * rating;
      movieScores[movieId].weightSum   += Math.abs(similarity);
    });
  });

  // Convert to predicted scores and sort
  return Object.entries(movieScores)
    .map(([id, { weightedSum, weightSum, topNeighbour }]) => {
      const movieId = Number(id);
      const movie   = allMovies.find(m => m.id === movieId);
      if (!movie) return null;
      const score  = weightedSum / weightSum;   // weighted average
      const reason = `Loved by ${topNeighbour.name} (${topNeighbour.archetype})`;
      return { movie, score, reason, topNeighbour };
    })
    .filter(Boolean)
    .sort((a, b) => b.score - a.score)
    .slice(0, topN);
}
