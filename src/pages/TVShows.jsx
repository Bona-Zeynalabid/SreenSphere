import { useEffect, useState } from "react";
import { getTrendingTV, searchTV } from "../services/tmdb";
import MovieCard from "../components/MovieCard";

export default function TVShows() {
  const [shows, setShows] = useState([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [searching, setSearching] = useState(false);
  const [error, setError] = useState(null);

  // Fetch trending TV shows on initial load
  useEffect(() => {
    const fetchTVShows = async () => {
      try {
        setLoading(true);
        const res = await getTrendingTV();
        
        setShows(res.results || []);
        setError(null);
      } catch (err) {
        console.error("Error fetching TV shows:", err);
        setError("Failed to load TV shows");
      } finally {
        setLoading(false);
      }
    };

    fetchTVShows();
  }, []);

  // Automatic search when query changes (debounced)
  useEffect(() => {
    const searchTimeout = setTimeout(async () => {
      if (query.trim() === "") {
        // If search is empty, fetch trending again
        try {
          setSearching(true);
          const res = await getTrendingTV();
          setShows(res.results || []);
          setError(null);
        } catch (err) {
          console.error("Error fetching trending TV shows:", err);
          setError("Failed to load TV shows");
        } finally {
          setSearching(false);
        }
      } else {
        // Search TV shows with the query
        try {
          setSearching(true);
          const res = await searchTV(query);
          
          setShows(res.results || []);
          setError(null);
        } catch (err) {
          console.error("Error searching TV shows:", err);
          setError("Failed to search TV shows");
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
        const res = await getTrendingTV();
        setShows(res.results || []);
        setError(null);
      } catch (err) {
        console.error("Error fetching trending TV shows:", err);
        setError("Failed to load TV shows");
      } finally {
        setSearching(false);
      }
    } else {
      // Search TV shows with the query
      try {
        setSearching(true);
        const res = await searchTV(query);
        setShows(res.results || []);
        setError(null);
      } catch (err) {
        console.error("Error searching TV shows:", err);
        setError("Failed to search TV shows");
      } finally {
        setSearching(false);
      }
    }
  };

  if (loading) {
    return (
      <div className="pt-24 px-6 min-h-screen flex justify-center items-center">
        <div className="text-xl">Loading TV shows...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="pt-24 px-6 min-h-screen flex justify-center items-center">
        <div className="text-xl text-red-500">{error}</div>
      </div>
    );
  }

  return (
    <div className="pt-20 sm:pt-24 px-4 sm:px-6 min-h-screen">
      {/* Header with title and search count */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent mb-5">
          {query ? `Search Results for "${query}"` : "Trending TV Shows"}
        </h1>
        
        {query && (
          <button
            onClick={() => setQuery("")}
            className="text-blue-500 hover:text-blue-400 text-sm sm:text-base flex items-center"
          >
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
            Clear Search
          </button>
        )}
      </div>

      {/* Search Form */}
      <form onSubmit={handleSearchSubmit} className="mb-8">
        <div className="relative">
          <input
            type="text"
            placeholder="Search TV shows by title... (start typing for instant results)"
            className="w-full p-4 pl-12 pr-12 rounded-lg bg-zinc-200 dark:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          
          {/* Search icon */}
          <svg 
            className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-500"
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          
          {/* Search indicator */}
          {searching && (
            <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
              <div className="animate-spin h-5 w-5 border-2 border-blue-500 rounded-full border-t-transparent"></div>
            </div>
          )}
          
          {/* Clear button - shows when there's text and not searching */}
          {query && !searching && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
            </button>
          )}
        </div>
        
        {/* Search hint and results count */}
        <div className="flex justify-between items-center mt-2">
          <p className="text-sm text-gray-500">
            {query ? `Showing results for "${query}"` : "Showing trending TV shows"}
          </p>
          <p className="text-sm text-gray-500">
            Found {shows.length} {shows.length === 1 ? 'show' : 'shows'}
          </p>
        </div>
      </form>

      {/* TV Shows Grid */}
      {shows.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4 md:gap-5 lg:gap-6">
          {shows.map(show => (
            <MovieCard key={show.id} item={show} type="tv" />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <svg 
            className="w-16 h-16 mx-auto text-gray-600 mb-4"
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
          <p className="text-gray-500 text-lg mb-4">No TV shows found</p>
          {query && (
            <button
              onClick={() => setQuery("")}
              className="text-blue-500 hover:text-blue-400 font-medium"
            >
              Clear search and show trending TV shows
            </button>
          )}
        </div>
      )}
    </div>
  );
}