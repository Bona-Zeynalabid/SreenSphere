import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { getMovieDetails, getTVDetails } from "../services/tmdb";
import { motion } from "framer-motion";
import { addToHistory } from "../utils/history";

export default function Detail() {
  const { id } = useParams();
  const isMovie = window.location.pathname.includes("movie");

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const res = isMovie
          ? await getMovieDetails(id)
          : await getTVDetails(id);
        
       
        setData(res);
        
      } catch (error) {
        console.error("Error fetching details:", error);
        setError("Failed to load content. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchData();
    }
  }, [id, isMovie]);

  // Handle Watch Now click
  const handleWatchNow = () => {
    if (data) {
      addToHistory(data);
    }
  };

  // Format runtime to hours and minutes
  const formatRuntime = (minutes) => {
    if (!minutes) return "N/A";
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
  };

  // Format date to readable format
  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="pt-28 px-6 min-h-screen flex items-center justify-center"
      >
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-xl">Loading...</p>
        </div>
      </motion.div>
    );
  }

  if (error || !data) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="pt-28 px-6 min-h-screen flex items-center justify-center"
      >
        <div className="text-center">
          <p className="text-xl text-red-500 mb-4">{error || "Content not found"}</p>
          <Link 
            to="/" 
            className="inline-block bg-blue-500 px-6 py-3 rounded-lg text-white hover:bg-blue-600 transition"
          >
            Go Back Home
          </Link>
        </div>
      </motion.div>
    );
  }

  // Get the title/name
  const title = data.title || data.name || "Untitled";
  
  // Get runtime
  const runtime = isMovie 
    ? data.runtime 
    : data.episode_run_time?.[0] || data.last_episode_to_air?.runtime;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="pt-20 md:pt-28 px-4 md:px-6 min-h-screen 
      bg-gradient-to-br from-black via-zinc-900 to-black
      dark:from-black dark:to-zinc-900
      light:from-gray-100 light:to-white"
    >
      <div className="max-w-7xl mx-auto">
        {/* Back button */}
        <Link 
          to={isMovie ? "/movies" : "/tvshows"}
          className="inline-flex items-center text-gray-400 hover:text-white mb-6 transition"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to {isMovie ? "Movies" : "TV Shows"}
        </Link>

        <div className="grid md:grid-cols-2 gap-6 md:gap-10">
          {/* Poster */}
          {data.poster_path ? (
            <img
              className="rounded-xl shadow-2xl w-full max-w-md mx-auto md:mx-0"
              src={`https://image.tmdb.org/t/p/w500${data.poster_path}`}
              alt={title}
            />
          ) : (
            <div className="w-full max-w-md mx-auto md:mx-0 aspect-[2/3] bg-gray-800 rounded-xl flex items-center justify-center">
              <p className="text-gray-400">No poster available</p>
            </div>
          )}

          {/* Details */}
          <div className="space-y-4 md:space-y-6">
            <h1 className="text-3xl md:text-4xl font-bold">
              {title}
            </h1>

            {/* Ratings and basic info */}
            <div className="flex flex-wrap gap-4 text-sm md:text-base">
              {data.vote_average > 0 && (
                <p className="flex items-center">
                  <span className="text-yellow-400 mr-1">⭐</span> 
                  {data.vote_average.toFixed(1)}
                </p>
              )}
              
              {(data.release_date || data.first_air_date) && (
                <p className="flex items-center">
                  <span className="mr-1">📅</span> 
                  {formatDate(data.release_date || data.first_air_date)}
                </p>
              )}
              
              {runtime > 0 && (
                <p className="flex items-center">
                  <span className="mr-1">⏱</span> 
                  {formatRuntime(runtime)}
                </p>
              )}

              {data.number_of_seasons && (
                <p className="flex items-center">
                  <span className="mr-1">📺</span>
                  {data.number_of_seasons} Season{data.number_of_seasons !== 1 ? 's' : ''}
                </p>
              )}
            </div>

            {/* Genres */}
            {data.genres && data.genres.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {data.genres.map(genre => (
                  <span 
                    key={genre.id}
                    className="px-3 py-1 bg-zinc-800 rounded-full text-sm"
                  >
                    {genre.name}
                  </span>
                ))}
              </div>
            )}

            {/* Overview */}
            {data.overview ? (
              <p className="text-gray-300 leading-relaxed">
                {data.overview}
              </p>
            ) : (
              <p className="text-gray-500 italic">No overview available</p>
            )}

            {/* Additional TV info */}
            {!isMovie && data.last_episode_to_air && (
              <p className="text-sm text-gray-400">
                Last episode: {data.last_episode_to_air.name} 
                {data.last_episode_to_air.air_date && ` (${formatDate(data.last_episode_to_air.air_date)})`}
              </p>
            )}

            {/* Watch button */}
            <Link
              to={`/watch/${isMovie ? "movie" : "tv"}/${id}`}
              onClick={handleWatchNow}
              className="inline-block bg-blue-500 px-6 md:px-8 py-3 md:py-4 rounded-lg
              text-white hover:bg-blue-600 hover:scale-105 transition font-semibold text-lg"
            >
              Watch Now
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
}