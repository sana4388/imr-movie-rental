import MovieList from "@/components/MovieList";

export default function Home() {
  async function signUp() {
    await supabase.auth.signUp({ email, password });
  }

  return (
    <main>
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

      <MovieList></MovieList>
      
      <section className="about-section" id="about">
        <h2>About IMR</h2>
        <p>
          Internet Movies Rental makes it easy to explore and
          discover movies for your next movie night.
        </p>
      </section>
    </main>
  );
}
