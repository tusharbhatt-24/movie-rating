// Synthetic user profiles for collaborative filtering
// Each user has ratings for a subset of movies (by movie id)
// Ratings: 1–5 (only rated movies are listed)

const SYNTHETIC_USERS = [
  {
    id: "u1",
    name: "Alex",
    avatar: "🎬",
    archetype: "Sci-Fi & Thriller Fan",
    ratings: {
      // Hollywood
      1: 5, 2: 5, 3: 5, 6: 4, 8: 4, 21: 5, 22: 5, 23: 5, 40: 4,
      16: 5, 4: 4, 19: 5, 30: 4, 32: 5, 31: 4, 87: 4, 33: 4,
      // Korean
      88: 5, 84: 4, 94: 5, 86: 4
    }
  },
  {
    id: "u2",
    name: "Priya",
    avatar: "🎭",
    archetype: "Bollywood & Drama Lover",
    ratings: {
      // Bollywood
      51: 5, 52: 5, 53: 4, 54: 4, 55: 5, 56: 5, 58: 4, 59: 5, 63: 4, 64: 5, 67: 5, 68: 5,
      // Hollywood Drama
      5: 5, 7: 4, 9: 3, 24: 5, 35: 4,
      // Korean
      89: 5, 90: 5, 91: 5, 93: 4
    }
  },
  {
    id: "u3",
    name: "Sam",
    avatar: "🚀",
    archetype: "Action & Blockbuster Fan",
    ratings: {
      // Hollywood Action
      1: 5, 6: 5, 8: 5, 14: 5, 23: 4, 34: 5,
      2: 4, 3: 3, 27: 4, 26: 3,
      // Tollywood
      71: 5, 72: 5, 73: 5, 74: 4, 75: 5, 76: 5, 80: 4,
      // Korean
      84: 4, 88: 3
    }
  },
  {
    id: "u4",
    name: "Riley",
    avatar: "😂",
    archetype: "K-Drama & Romance Addict",
    ratings: {
      // K-Drama
      88: 5, 89: 5, 90: 5, 91: 5, 92: 5, 93: 4, 94: 4, 95: 5, 96: 5,
      // Korean films
      83: 5, 85: 4,
      // Bollywood Romance
      51: 5, 61: 4, 63: 4, 59: 4, 64: 5,
      // Hollywood Romance/Comedy
      12: 5, 35: 5, 28: 4
    }
  },
  {
    id: "u5",
    name: "Morgan",
    avatar: "🏆",
    archetype: "World Cinema Purist",
    ratings: {
      // Classic Hollywood
      4: 5, 5: 5, 9: 5, 24: 5, 25: 5, 30: 5,
      // Korean Cinema
      83: 5, 87: 5, 85: 5, 86: 5, 84: 4,
      // Bollywood classics
      67: 5, 68: 5, 55: 4, 65: 5,
      // Tollywood epics
      72: 4, 73: 5, 71: 4,
      // Arthouse
      37: 5, 33: 4, 35: 5, 36: 5
    }
  }
];
