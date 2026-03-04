import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import MovieCard from "../components/MovieCard";
import { getHistory, clearHistory, removeFromHistory } from "../utils/history";
import { motion, AnimatePresence } from "framer-motion";

export default function History() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = () => {
    try {
      const stored = getHistory();
      // Sort by watchedAt (newest first)
      const sorted = stored.sort((a, b) => 
        new Date(b.watchedAt) - new Date(a.watchedAt)
      );
      setHistory(sorted);
    } catch (error) {
      console.error("Error loading history:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleClearHistory = () => {
    if (window.confirm("Are you sure you want to clear your watch history?")) {
      clearHistory();
      setHistory([]);
    }
  };

  const handleRemoveItem = (id) => {
    const updated = removeFromHistory(id);
    setHistory(updated);
  };

  if (loading) {
    return (
      <div className="pt-20 sm:pt-24 px-4 sm:px-6 min-h-screen flex justify-center items-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-400">Loading history...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-20 sm:pt-24 px-4 sm:px-6 min-h-screen bg-gradient-to-br from-black via-zinc-900 to-black">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Watch History
            </h1>
            <p className="text-gray-400 mt-1">
              {history.length} {history.length === 1 ? 'item' : 'items'} in your history
            </p>
          </div>
          
          {history.length > 0 && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleClearHistory}
              className="bg-red-500/10 hover:bg-red-500/20 text-red-500 
                border border-red-500/30 hover:border-red-500/50
                px-4 py-2 rounded-lg font-medium transition-all duration-300
                flex items-center justify-center gap-2 w-full sm:w-auto"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
              Clear History
            </motion.button>
          )}
        </div>

        {/* History Grid */}
        {history.length > 0 ? (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4"
          >
            <AnimatePresence>
              {history.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: index * 0.05 }}
                  className="relative group"
                >
                  <Link to={`/watch/${item.type}/${item.id}`}>
                    <MovieCard
                      item={item}
                      type={item.type}
                    />
                  </Link>
                  
                  {/* Watched timestamp */}
                  <div className="absolute bottom-2 left-2 right-2 
                    bg-black/60 backdrop-blur-sm rounded-lg p-2
                    opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <p className="text-xs text-gray-300">
                      Watched: {new Date(item.watchedAt).toLocaleDateString()}
                    </p>
                  </div>

                  {/* Remove button */}
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      handleRemoveItem(item.id);
                    }}
                    className="absolute top-2 right-2 bg-red-500/80 hover:bg-red-500 
                      text-white p-1.5 rounded-full opacity-0 group-hover:opacity-100 
                      transition-all duration-300 shadow-lg"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-20 bg-zinc-900/50 rounded-2xl border border-zinc-800"
          >
            {/* Empty state icon */}
            <svg 
              className="w-24 h-24 mx-auto text-gray-600 mb-4"
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            
            <h3 className="text-2xl font-bold text-white mb-2">No watch history yet</h3>
            <p className="text-gray-400 mb-8 max-w-md mx-auto">
              Start watching movies and TV shows to build your history. 
              Your watched items will appear here automatically.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/movies"
                className="bg-blue-500 hover:bg-blue-600 px-6 py-3 rounded-lg 
                  text-white font-medium transition transform hover:scale-105"
              >
                Browse Movies
              </Link>
              <Link
                to="/tvshows"
                className="bg-purple-500 hover:bg-purple-600 px-6 py-3 rounded-lg 
                  text-white font-medium transition transform hover:scale-105"
              >
                Browse TV Shows
              </Link>
            </div>
          </motion.div>
        )}

        {/* History info */}
        {history.length > 0 && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-8 p-4 bg-zinc-900/50 rounded-lg text-sm text-gray-400 border border-zinc-800"
          >
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>
                History is stored locally in your browser. 
                <span className="text-blue-400 ml-1">Last {history.length} items shown.</span>
              </span>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}