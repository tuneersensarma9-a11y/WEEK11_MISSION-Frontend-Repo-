const API_KEY = import.meta.env.VITE_API_KEY;

const BASE_URL = "https://api.themoviedb.org/3";

export const IMAGE_PATH = "https://image.tmdb.org/t/p/w500";

export const fetchPopularMovies = async () => {
  const res = await fetch(
    `${BASE_URL}/movie/popular?api_key=${API_KEY}`
  );

  return res.json();
};

export const searchMovies = async (query) => {
  const res = await fetch(
    `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${query}`
  );

  return res.json();
};

export const fetchSavedMovies = async () => {
  const res = await fetch(
    "https://week11-mission-backend-repo.onrender.com/posts"
  );

  return res.json();
};