"use client";
import { supabase } from "@/lib/supabase";
import { useState, useEffect } from "react";
import { Movie } from "@/data/movies";


const MovieList = () => {
    const [search, setSearch] = useState("");
    const [movies, setMovies] = useState<Movie[]>([]);
    useEffect(() => {
      getMovies()
    }, [])
    async function getMovies() {
      const { data, error } = await supabase.from('movies').select()
      if (error) {
        console.error(error)
        return
      }
      setMovies(data)
    }
    const filteredMovies = movies.filter((movie) =>
      `${movie.title} ${movie.actors}`
      .toLowerCase()
      .includes(search.toLowerCase())
    );

  return (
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
  );
}

export default MovieList;