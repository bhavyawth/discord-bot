import axios from 'axios';
import { TMDB_API_KEY } from '../config/index.js';

export async function fetchMovies({ genre = '', region = 'US', year = '' }) {
  console.log("Fetching movies with params:", { genre, region, year });
  const params = {
    api_key: TMDB_API_KEY,
    sort_by: 'popularity.desc',
    with_genres: genre,
    region,
    primary_release_year: year || undefined,
  };

  try {
    const res = await axios.get('https://api.themoviedb.org/3/discover/movie', { params });
    const movies = res.data.results.slice(0, 5); // top 5 movies
    return movies.map(movie => `${movie.title} (${movie.release_date})`);
  } catch (err) {
    console.error("❌ Error in fetchMovies:", err.message);
    return ["Could not fetch movies due to an error. Please try again later."];
  }
}
