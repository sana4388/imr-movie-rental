"use client";

import { useState } from "react";

const sampleMovies = [
  {
    id: 1,
    title: "Inception",
    actors: "Leonardo DiCaprio, Joseph Gordon-Levitt",
    release_year: 2010,
    poster: "https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg",
  },
  {
    id: 2,
    title: "Interstellar",
    actors: "Matthew McConaughey, Anne Hathaway",
    release_year: 2014,
    poster: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
  },
  {
    id: 3,
    title: "The Dark Knight",
    actors: "Christian Bale, Heath Ledger",
    release_year: 2008,
    poster: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
  },
  {
    id: 4,
    title: "Titanic",
    actors: "Leonardo DiCaprio, Kate Winslet",
    release_year: 1997,
    poster: "https://image.tmdb.org/t/p/w500/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg",
  },
  {
    id: 5,
    title: "Avatar",
    actors: "Sam Worthington, Zoe Saldana",
    release_year: 2009,
    poster: "https://image.tmdb.org/t/p/w500/gKY6q7SjCkAU6FqvqWybDYgUKIF.jpg",
  },
  {
    id: 6,
    title: "The Avengers",
    actors: "Robert Downey Jr., Chris Evans",
    release_year: 2012,
    poster: "https://image.tmdb.org/t/p/w500/RYMX2wcKCBAr24UyPD7xwmjaTn.jpg",
  },
];

export default function Home() {
  const [movies] = useState(sampleMovies);
  const [search, setSearch] = useState("");

  const filteredMovies = movies.filter((movie) =>
    `${movie.title} ${movie.actors}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <main>
      <nav className="navbar">
        <a href="#" className="logo">IMR<span>.</span></a>

        <div className="nav-links">
          <a href="#">Home</a>
          <a href="#movies">Movies</a>
          <a href="#about">About Us</a>
          <a href="#contact">Contact</a>
          <a href="#account">My Account</a>
        </div>
      </nav>

      <section className="hero">
        <p className="eyebrow">WELCOME TO IMR</p>
        <h1>Your next favourite movie is waiting.</h1>
        <p>
          Explore our movie collection and discover something
          great to watch.
        </p>
        <a href="#movies" className="hero-button">
          Explore Movies
        </a>
      </section>

      <section className="movies-section" id="movies">
        <div className="section-heading">
          <div>
            <p className="eyebrow">OUR COLLECTION</p>
            <h2>Browse Movies</h2>
            <p>Find your next movie night favourite.</p>
          </div>

          <span className="movie-count">
            {filteredMovies.length} Movies
          </span>
        </div>

        <input
          className="search-input"
          type="text"
          placeholder="Search by movie title or actor..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <div className="movie-grid">
          {filteredMovies.length > 0 ? (
            filteredMovies.map((movie) => (
              <article className="movie-card" key={movie.id}>
                <img
                  className="movie-poster"
                  src={movie.poster}
                  alt={`${movie.title} movie poster`}
                  loading="lazy"
                />

                <div className="movie-info">
                  <h3>{movie.title}</h3>
                  <p><strong>Actors:</strong> {movie.actors}</p>
                  <p>
                    <strong>Release Year:</strong> {movie.release_year}
                  </p>
                </div>
              </article>
            ))
          ) : (
            <p className="empty-message">No movies found.</p>
          )}
        </div>
      </section>

      <section className="about-section" id="about">
        <h2>About IMR</h2>
        <p>
          Internet Movies Rental makes it easy to explore and
          discover movies for your next movie night.
        </p>
      </section>

      <footer className="footer" id="contact">
        <div>
          <h2>IMR<span>.</span></h2>
          <p>Your destination for movie entertainment.</p>
        </div>

        <div>
          <h3>Contact Us</h3>
          <p>Email: support@imr.com</p>
          <p>Phone: (403) 555-0100</p>
          <p>Calgary, Alberta, Canada</p>
        </div>

        <p className="copyright">
          © 2026 Internet Movies Rental. All rights reserved.
        </p>
      </footer>
    </main>
  );
}
