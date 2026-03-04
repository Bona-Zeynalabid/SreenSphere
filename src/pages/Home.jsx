import { useEffect, useState } from "react";
import { getTrendingMovies, getTrendingTV, searchMovies, searchTV } from "../services/tmdb";
import MovieCard from "../components/MovieCard";
import HeroCarousel from "../components/HeroCarousel";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

export default function Home() {
  const [movies, setMovies] = useState([]);
  const [tv, setTV] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [heroBanners, setHeroBanners] = useState([]);
  const [currentBanner, setCurrentBanner] = useState(0);

  // Fetch trending data and setup hero banners
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        
        const [moviesRes, tvRes] = await Promise.all([
          getTrendingMovies(),
          getTrendingTV()
        ]);
        
       
        
        // Combine movies and TV shows for hero banners
        const allTrending = [
          ...(moviesRes.results || []).slice(0, 5),
          ...(tvRes.results || []).slice(0, 5)
        ].sort(() => 0.5 - Math.random()).slice(0, 5);
        
        setHeroBanners(allTrending);
        
        // Get random items for display
        const randomMovies = getRandomItems(moviesRes.results, 10);
        const randomTV = getRandomItems(tvRes.results, 10);
        
        setMovies(randomMovies);
        setTV(randomTV);
        
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchData();
  }, []);

  // Auto-slide hero banners
  useEffect(() => {
    if (heroBanners.length === 0) return;
    
    const interval = setInterval(() => {
      setCurrentBanner((prev) => (prev + 1) % heroBanners.length);
    }, 5000); // Change every 5 seconds
    
    return () => clearInterval(interval);
  }, [heroBanners.length]);

  // Manual navigation for hero banners
  const nextBanner = () => {
    setCurrentBanner((prev) => (prev + 1) % heroBanners.length);
  };
  
  const prevBanner = () => {
    setCurrentBanner((prev) => (prev - 1 + heroBanners.length) % heroBanners.length);
  };

  const handleRefresh = () => {
  setLoading(true);
  // Re-fetch data with new random selection
  Promise.all([getTrendingMovies(), getTrendingTV()])
    .then(([moviesRes, tvRes]) => {
      setMovies(getRandomItems(moviesRes.results, 6));
      setTV(getRandomItems(tvRes.results, 6));
    })
    .catch(error => console.error("Error refreshing data:", error))
    .finally(() => setLoading(false));
};
  // Function to get random items
  const getRandomItems = (array, count) => {
    if (!array || array.length === 0) return [];
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled.slice(0, count);
  };

  // Search function
  const handleSearch = async (query) => {
    if (!query.trim()) {
      setShowSearchResults(false);
      setSearchResults([]);
      return;
    }
    
    setIsSearching(true);
    setShowSearchResults(true);
    
    try {
      // Search both movies and TV shows in parallel
      const [moviesRes, tvRes] = await Promise.all([
        searchMovies(query),
        searchTV(query)
      ]);
      
      // Combine and sort results
      const combined = [
        ...(moviesRes.results || []).map(item => ({ ...item, mediaType: 'movie' })),
        ...(tvRes.results || []).map(item => ({ ...item, mediaType: 'tv' }))
      ].sort((a, b) => b.popularity - a.popularity).slice(0, 6); // Limit to 6 results
      
      setSearchResults(combined);
    } catch (error) {
      console.error("Search error:", error);
    } finally {
      setIsSearching(false);
    }
  };

  // Debounced search
  useEffect(() => {
    const timer = setTimeout(() => {
      handleSearch(searchQuery);
    }, 500);
    
    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Click outside to close search results
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (!e.target.closest('.search-container')) {
        setShowSearchResults(false);
      }
    };
    
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-zinc-900 to-black">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-xl text-white">Loading amazing content...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-zinc-900 to-black text-white">
      {/* Hero Banner Section */}
      {heroBanners.length > 0 && (
        <div className="relative h-[60vh] sm:h-[70vh] lg:h-[80vh] w-full overflow-hidden">
          {/* Background image with overlay */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentBanner}
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7 }}
              className="absolute inset-0"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent z-10"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10"></div>
              <img
                src={`https://image.tmdb.org/t/p/original${heroBanners[currentBanner]?.backdrop_path}`}
                alt={heroBanners[currentBanner]?.title || heroBanners[currentBanner]?.name}
                className="w-full h-full object-cover"
              />
            </motion.div>
          </AnimatePresence>

          {/* Hero Content */}
          <div className="absolute inset-0 z-20 flex items-center">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
              <motion.div
                key={currentBanner}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="max-w-2xl"
              >
                <p className="text-sm sm:text-base text-blue-400 font-semibold mb-2">
                  {heroBanners[currentBanner]?.title ? 'Movie' : 'TV Show'}
                </p>
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
                  {heroBanners[currentBanner]?.title || heroBanners[currentBanner]?.name}
                </h1>
                <p className="text-sm sm:text-base md:text-lg text-gray-300 mb-6 line-clamp-3">
                  {heroBanners[currentBanner]?.overview}
                </p>
                <div className="flex gap-4">
                  <Link
                    to={`/${heroBanners[currentBanner]?.title ? 'movie' : 'tv'}/${heroBanners[currentBanner]?.id}`}
                    className="bg-blue-500 hover:bg-blue-600 px-6 py-3 rounded-lg font-semibold transition transform hover:scale-105"
                  >
                    Watch Now
                  </Link>
                  <Link
                    to={`/${heroBanners[currentBanner]?.title ? 'movie' : 'tv'}/${heroBanners[currentBanner]?.id}`}
                    className="bg-zinc-800/80 hover:bg-zinc-700 px-6 py-3 rounded-lg font-semibold backdrop-blur-sm transition"
                  >
                    More Info
                  </Link>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevBanner}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 z-30 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full transition"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={nextBanner}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 z-30 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full transition"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Dots Indicator */}
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 z-30 flex gap-2">
            {heroBanners.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentBanner(index)}
                className={`h-2 rounded-full transition-all ${
                  index === currentBanner 
                    ? 'w-8 bg-blue-500' 
                    : 'w-2 bg-white/50 hover:bg-white/80'
                }`}
              />
            ))}
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Search Bar - Beautiful and Prominent */}
        <div className="mb-8 sm:mb-12 search-container relative">
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="relative"
          >
            {/* Search Input with Glass Effect */}
            <div className="relative group">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for movies or TV shows..."
                className="w-full px-6 py-4 pl-14 pr-12 text-white bg-zinc-900/50 backdrop-blur-md border border-zinc-700 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all placeholder-gray-400 text-lg"
              />
              
              {/* Search Icon */}
              <svg
                className="absolute left-4 top-1/2 transform -translate-y-1/2 w-6 h-6 text-gray-400 group-focus-within:text-blue-500 transition"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>

              {/* Loading Spinner or Clear Button */}
              {isSearching ? (
                <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
                  <div className="w-5 h-5 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                </div>
              ) : searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white transition"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              )}
            </div>

            {/* Search Results Dropdown */}
            <AnimatePresence>
              {showSearchResults && searchResults.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="absolute z-50 w-full mt-2 bg-zinc-900/95 backdrop-blur-md border border-zinc-700 rounded-xl overflow-hidden shadow-2xl"
                >
                  <div className="p-2">
                    {searchResults.map((item) => (
                      <Link
                        key={`${item.mediaType}-${item.id}`}
                        to={`/${item.mediaType}/${item.id}`}
                        onClick={() => setShowSearchResults(false)}
                        className="flex items-center gap-3 p-3 hover:bg-zinc-800 rounded-lg transition group"
                      >
                        {/* Thumbnail */}
                        <div className="w-12 h-16 flex-shrink-0 bg-zinc-800 rounded overflow-hidden">
                          {item.poster_path ? (
                            <img
                              src={`https://image.tmdb.org/t/p/w92${item.poster_path}`}
                              alt={item.title || item.name}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-xs text-gray-500">
                              No image
                            </div>
                          )}
                        </div>
                        
                        {/* Info */}
                        <div className="flex-1">
                          <h4 className="font-semibold group-hover:text-blue-400 transition">
                            {item.title || item.name}
                          </h4>
                          <div className="flex items-center gap-3 text-sm text-gray-400">
                            <span>{item.mediaType === 'movie' ? 'Movie' : 'TV Show'}</span>
                            <span>•</span>
                            <span>⭐ {item.vote_average?.toFixed(1) || 'N/A'}</span>
                          </div>
                        </div>
                        
                        {/* Arrow */}
                        <svg className="w-5 h-5 text-gray-500 group-hover:text-blue-400 transition" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </Link>
                    ))}
                  </div>
                  
                  {/* View all results link */}
                  <div className="p-2 border-t border-zinc-800">
                    <Link
                      to={`/search?q=${encodeURIComponent(searchQuery)}`}
                      onClick={() => setShowSearchResults(false)}
                      className="block text-center text-sm text-blue-400 hover:text-blue-300 py-2 transition"
                    >
                      View all results for "{searchQuery}"
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Search hint */}
            {!searchQuery && (
              <p className="text-sm text-gray-500 mt-2 flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Search across 500,000+ movies and TV shows
              </p>
            )}
          </motion.div>
        </div>

        {/* Refresh Button */}
        <div className="flex justify-end mb-6">
          <button
            onClick={handleRefresh}
            className="group flex items-center gap-2 px-4 py-2 bg-zinc-800/50 hover:bg-zinc-700 rounded-lg transition backdrop-blur-sm"
          >
            <svg className="w-4 h-4 group-hover:rotate-180 transition-transform duration-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            <span>Refresh </span>
          </button>
        </div>

        {/* Movies Section */}
        <section className="mb-10 sm:mb-12">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              Trending Movies
            </h2>
            <Link to="/movies" className="text-blue-400 hover:text-blue-300 flex items-center gap-1 group">
              <span>View All</span>
              <svg className="w-4 h-4 group-hover:translate-x-1 transition" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
          
          {/* Mobile Horizontal Scroll */}
          <div className="block sm:hidden">
            <div className="flex gap-3 overflow-x-auto pb-4 -mx-2 px-2 scrollbar-hide">
              {movies.map(movie => (
                <div key={movie.id} className="flex-shrink-0 w-36 xs:w-40">
                  <MovieCard item={movie} type="movie" />
                </div>
              ))}
            </div>
          </div>
          
          {/* Desktop Grid */}
          <div className="hidden sm:grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-5">
            {movies.slice(0, 10).map(movie => (
              <MovieCard key={movie.id} item={movie} type="movie" />
            ))}
          </div>
        </section>

        {/* TV Shows Section */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
              Trending TV Shows
            </h2>
            <Link to="/tv" className="text-purple-400 hover:text-purple-300 flex items-center gap-1 group">
              <span>View All</span>
              <svg className="w-4 h-4 group-hover:translate-x-1 transition" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
          
          {/* Mobile Horizontal Scroll */}
          <div className="block sm:hidden">
            <div className="flex gap-3 overflow-x-auto pb-4 -mx-2 px-2 scrollbar-hide">
              {tv.map(show => (
                <div key={show.id} className="flex-shrink-0 w-36 xs:w-40">
                  <MovieCard item={show} type="tv" />
                </div>
              ))}
            </div>
          </div>
          
          {/* Desktop Grid */}
          <div className="hidden sm:grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-5">
            {tv.slice(0, 10).map(show => (
              <MovieCard key={show.id} item={show} type="tv" />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}