import { useEffect, useState } from "react";
import { getTrendingMovies, searchMovies } from "../services/tmdb";
import MovieCard from "../components/MovieCard";

export default function Movies() {
  const [movies, setMovies] = useState([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [searching, setSearching] = useState(false);

  // Fetch trending movies on initial load
  useEffect(() => {
    const fetchTrending = async () => {
      try {
        setLoading(true);
        const res = await getTrendingMovies();
        
        setMovies(res.results || []); // Fixed: res.results not res.data.results
      } catch (error) {
        console.error("Error fetching trending movies:", error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchTrending();
  }, []);

  // Automatic search when query changes (debounced)
  useEffect(() => {
    const searchTimeout = setTimeout(async () => {
      if (query.trim() === "") {
        // If search is empty, fetch trending again
        try {
          setSearching(true);
          const res = await getTrendingMovies();
          setMovies(res.results || []);
        } catch (error) {
          console.error("Error fetching trending:", error);
        } finally {
          setSearching(false);
        }
      } else {
        // Search movies with the query
        try {
          setSearching(true);
          const res = await searchMovies(query);
          setMovies(res.results || []);
        } catch (error) {
          console.error("Error searching movies:", error);
        } finally {
          setSearching(false);
        }
      }
    }, 500); // 500ms debounce - waits for user to stop typing

    return () => clearTimeout(searchTimeout);
  }, [query]); // Runs whenever query changes

  const handleSearchSubmit = async (e) => {
    e.preventDefault();
    if (query.trim() === "") {
      // If search is empty, fetch trending
      try {
        setSearching(true);
        const res = await getTrendingMovies();
        setMovies(res.results || []);
      } catch (error) {
        console.error("Error fetching trending:", error);
      } finally {
        setSearching(false);
      }
    } else {
      // Search movies with the query
      try {
        setSearching(true);
        const res = await searchMovies(query);
        setMovies(res.results || []);
      } catch (error) {
        console.error("Error searching movies:", error);
      } finally {
        setSearching(false);
      }
    }
  };

  if (loading) {
    return (
      <div className="pt-24 px-6 min-h-screen flex justify-center items-center">
        <div className="text-xl">Loading movies...</div>
      </div>
    );
  }

  return (
    <div className="pt-20 sm:pt-24 px-4 sm:px-6 min-h-screen">
      {/* Search Form */}
       <h2 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent mb-8">
             Popular Movies
            </h2>
      <form onSubmit={handleSearchSubmit} className="mb-6 sm:mb-8">
        <div className="relative">
          <input
            type="text"
            placeholder="Search movies... (start typing for instant results)"
            className="w-full p-3 sm:p-4 pr-12 rounded-lg bg-zinc-200 dark:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          
          {/* Search indicator */}
          {searching && (
            <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
              <div className="animate-spin h-5 w-5 border-2 border-blue-500 rounded-full border-t-transparent"></div>
            </div>
          )}
          
          {/* Clear button - shows when there's text */}
          {query && !searching && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
            </button>
          )}
        </div>
        
        {/* Search hint */}
        <p className="text-sm text-gray-500 mt-2">
          {query ? `Showing results for "${query}"` : "Showing trending movies"}
        </p>
      </form>

      {/* Results count */}
      <div className="mb-4 text-sm text-gray-600 dark:text-gray-400">
        Found {movies.length} movies
      </div>

      {/* Movies Grid */}
      {movies.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4 md:gap-5 lg:gap-6">
          {movies.map(movie => (
            <MovieCard key={movie.id} item={movie} type="movie" />
          ))}
        </div>
      ) : (
        <div className="text-center py-10">
          <p className="text-gray-500">No movies found</p>
          {query && (
            <button
              onClick={() => setQuery("")}
              className="mt-4 text-blue-500 hover:underline"
            >
              Clear search
            </button>
          )}
        </div>
      )}
    </div>
  );
}