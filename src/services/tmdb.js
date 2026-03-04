const API_KEY = import.meta.env.VITE_TMDB_KEY;

if (!API_KEY) {
  console.error("❌ TMDb API Key is missing! Check your .env file");
}

const handleResponse = async (response) => {
  if (!response.ok) {
    const errorText = await response.text();
    console.error("API Error Response:", errorText);
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  const data = await response.json();
  return data;
};

// 🎬 Get Popular Movies
export const getTrendingMovies = async () => {
  try {
    const url = `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}`;
    const response = await fetch(url);
    return handleResponse(response);
  } catch (error) {
    console.error("Error fetching movies:", error);
    return { results: [] }; // Return empty results on error
  }
};

// 📺 Get Popular TV Shows
export const getTrendingTV = async () => {
  try {
    const url = `https://api.themoviedb.org/3/tv/popular?api_key=${API_KEY}`;
    
    const response = await fetch(url);
    return handleResponse(response);
  } catch (error) {
    console.error("Error fetching TV shows:", error);
    return { results: [] };
  }
};

// 🔎 Search Movies
export const searchMovies = async (query) => {
  try {
    const url = `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`;
    const response = await fetch(url);
    return handleResponse(response);
  } catch (error) {
    console.error("Error searching movies:", error);
    return { results: [] };
  }
};

// 🔎 Search TV Shows
export const searchTV = async (query) => {
  try {
    const url = `https://api.themoviedb.org/3/search/tv?api_key=${API_KEY}&query=${encodeURIComponent(query)}`;
    const response = await fetch(url);
    return handleResponse(response);
  } catch (error) {
    console.error("Error searching TV shows:", error);
    return { results: [] };
  }
};

// 🎥 Movie Details
export const getMovieDetails = async (id) => {
  try {
    const url = `https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}`;
    const response = await fetch(url);
    return handleResponse(response);
  } catch (error) {
    console.error("Error fetching movie details:", error);
    return null;
  }
};

// 📺 TV Details
export const getTVDetails = async (id) => {
  try {
    const url = `https://api.themoviedb.org/3/tv/${id}?api_key=${API_KEY}`;
    const response = await fetch(url);
    return handleResponse(response);
  } catch (error) {
    console.error("Error fetching TV details:", error);
    return null;
  }
};