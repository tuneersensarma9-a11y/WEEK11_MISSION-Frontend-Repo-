import { useEffect, useState } from "react";
import MovieCard from "../components/MovieCard";
import SearchBar from "../components/SearchBar";

const Home = () => {
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadMovies();
  }, []);

  const loadMovies = async () => {
    try {
      const res = await fetch(
        "https://week11-mission-backend-repo.onrender.com/posts"
      );

      const data = await res.json();

      setMovies(data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();

    if (search.trim()) {
      const filteredMovies = movies.filter((movie) =>
        movie.title.toLowerCase().includes(search.toLowerCase())
      );

      setMovies(filteredMovies);
    } else {
      loadMovies();
    }
  };

  return (
    <div className="app">
      <header>
        <h1>CINEFLIX</h1>

        <SearchBar
          search={search}
          setSearch={setSearch}
          handleSearch={handleSearch}
        />
      </header>

      <div className="movie-container">
        {movies.map((movie) => (
          <MovieCard
            key={movie._id}
            movie={{
              title: movie.title,
              overview: movie.content,
              poster: movie.poster,
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default Home;