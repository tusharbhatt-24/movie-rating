# CineMatch — Movie Recommendation System

A sleek, responsive, and client-side movie recommendation web application built with vanilla HTML, CSS, and JavaScript. CineMatch allows users to browse an extensive library of movies, rate them, and receive personalized recommendations powered by two different recommendation algorithms: Content-Based Filtering and Collaborative Filtering.

## 🌟 Features

- **Multi-Industry Support**: Browse movies from Hollywood, Bollywood (Hindi Cinema), Tollywood (Telugu Cinema), and K-Drama (Korean Cinema).
- **Dual Recommendation Engines**:
  - **Content-Based Engine**: Recommends movies similar to those you've highly rated by comparing genres, cast members, directors, and keywords (TF-IDF cosine similarity logic).
  - **Collaborative Engine**: Recommends movies based on what similar users (mock profiles) have enjoyed (Pearson correlation).
- **Live TMDB Posters**: Automatically fetches high-quality movie posters from The Movie Database (TMDB) API using movie IDs or title search fallbacks.
- **Personal API Key Support**: Users can securely input their own free TMDB API key in the UI for optimal performance and rate-limit avoidance (keys are securely stored in local browser storage).
- **Interactive UI**:
  - Glassmorphism design system and dark mode aesthetic.
  - Smooth micro-animations and hover effects.
  - Live search bar and dynamic genre filtering.
  - Interactive star-rating modal for rating movies.
- **Zero Server Setup**: The entire logic (including the vector math for recommendations) runs in your browser. No backend server is required!

## 🚀 How to Run

Because this is a pure frontend application, running it is incredibly simple:

1. Clone or download this repository.
2. Open `index.html` directly in any modern web browser.
   - *(Alternatively, you can run a local development server like Live Server for a better development experience).*
3. **Optional but Recommended**: Get a free API key from [TMDB](https://www.themoviedb.org/settings/api) and click the **"🔑 API Key"** button in the app's header to add it. This ensures movie posters load consistently without hitting rate limits on the shared default key.

## 📂 Project Structure

```text
/
├── index.html               # Main application UI layout
├── style.css                # Glassmorphism design and styling
├── app.js                   # Core application logic (UI state, interactions, API fetching)
├── data/
│   ├── movies.js            # Database of 200+ movies across 4 industries with TMDB IDs
│   └── users.js             # Mock user profiles for the collaborative filtering engine
└── engine/
    ├── content-based.js     # Logic for finding similar movies via metadata overlap
    └── collaborative.js     # Logic for finding similar users via Pearson correlation
```

## 🧠 How the Engines Work

### Content-Based Filtering (`engine/content-based.js`)
When you rate a movie highly (4 or 5 stars), this engine analyzes that movie's specific attributes:
1. **Genres**: What categories does the movie fall into?
2. **Director & Cast**: Who made and starred in the movie?
3. **Keywords**: Extracted from the movie's description.

It calculates a "feature vector" for all movies and uses **Cosine Similarity** to score how closely other unrated movies match your favorite ones.

### Collaborative Filtering (`engine/collaborative.js`)
This engine ignores what the movie is about and instead focuses on *who* liked it. 
1. It compares your exact ratings to a database of mock users (`data/users.js`).
2. It uses **Pearson Correlation** to find users who share your exact tastes.
3. It recommends movies that those "similar users" rated highly, but that you haven't seen yet.

## 🛠️ Built With

- **HTML5** (Semantic structure)
- **Vanilla CSS3** (Custom properties, Flexbox/Grid, Glassmorphism)
- **Vanilla JavaScript (ES6+)** (DOM manipulation, Fetch API, Math logic)
- **TMDB API** (Poster image resolution)
