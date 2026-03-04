import { useParams, Link } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import { getTVDetails } from "../services/tmdb";
import { motion, AnimatePresence } from "framer-motion";

export default function Watch() {
  const { id } = useParams();
  const isMovie = window.location.pathname.includes("movie");
  const [loading, setLoading] = useState(true);
  const [playerLoading, setPlayerLoading] = useState(true);
  const [season, setSeason] = useState(1);
  const [episode, setEpisode] = useState(1);
  const [tvDetails, setTvDetails] = useState(null);
  const [error, setError] = useState(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showControls, setShowControls] = useState(true);
  
  const playerContainerRef = useRef(null);
  const controlsTimeoutRef = useRef(null);

  // Fetch TV show details to get season and episode info
  useEffect(() => {
    const fetchTVDetails = async () => {
      if (!isMovie) {
        try {
          setLoading(true);
          const res = await getTVDetails(id);
          
          setTvDetails(res);
          
          // Set initial season and episode to the first available
          if (res.seasons && res.seasons.length > 0) {
            // Find first season that has episodes (usually season 1)
            const firstSeason = res.seasons.find(s => s.season_number > 0 && s.episode_count > 0) || res.seasons[0];
            setSeason(firstSeason.season_number);
            setEpisode(1);
          }
          setError(null);
        } catch (err) {
          console.error("Error fetching TV details:", err);
          setError("Failed to load TV show details");
        } finally {
          setLoading(false);
        }
      } else {
        setLoading(false);
      }
    };

    fetchTVDetails();
  }, [id, isMovie]);

  // Handle fullscreen change events
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  // Auto-hide controls in fullscreen
  useEffect(() => {
    if (isFullscreen) {
      const timeout = setTimeout(() => setShowControls(false), 3000);
      return () => clearTimeout(timeout);
    } else {
      setShowControls(true);
    }
  }, [isFullscreen, playerLoading]);

  // Handle mouse movement in fullscreen
  const handleMouseMove = () => {
    if (isFullscreen) {
      setShowControls(true);
      if (controlsTimeoutRef.current) {
        clearTimeout(controlsTimeoutRef.current);
      }
      controlsTimeoutRef.current = setTimeout(() => {
        setShowControls(false);
      }, 3000);
    }
  };

  // Toggle fullscreen
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      // Enter fullscreen
      if (playerContainerRef.current.requestFullscreen) {
        playerContainerRef.current.requestFullscreen();
      } else if (playerContainerRef.current.webkitRequestFullscreen) { // Safari
        playerContainerRef.current.webkitRequestFullscreen();
      } else if (playerContainerRef.current.msRequestFullscreen) { // IE/Edge
        playerContainerRef.current.msRequestFullscreen();
      }
    } else {
      // Exit fullscreen
      if (document.exitFullscreen) {
        document.exitFullscreen();
      } else if (document.webkitExitFullscreen) { // Safari
        document.webkitExitFullscreen();
      } else if (document.msExitFullscreen) { // IE/Edge
        document.msExitFullscreen();
      }
    }
  };

  // Generate seasons array from TV details
  const seasons = tvDetails?.seasons?.filter(s => s.season_number > 0 && s.episode_count > 0) || [];
  
  // Get episode count for selected season
  const selectedSeason = tvDetails?.seasons?.find(s => s.season_number === season);
  const episodeCount = selectedSeason?.episode_count || 12;

  // Generate episodes array based on episode count
  const episodes = Array.from({ length: episodeCount }, (_, i) => i + 1);

  // Construct URL based on your exact format
  const embedUrl = isMovie
    ? `https://vidsrc-embed.ru/embed/movie/${id}?autoplay=1`
    : `https://vidsrc-embed.ru/embed/tv?tmdb=${id}&season=${season}&episode=${episode}&sub_url=https%3A%2F%2Fvidsrc.me%2Fsample.srt&autoplay=1&autonext=1`;

  if (loading) {
    return (
      <div className="pt-20 md:pt-24 min-h-screen bg-black text-white px-4 md:px-6 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p>Loading {!isMovie && "TV show details..."}</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="pt-20 md:pt-24 min-h-screen bg-black text-white px-4 md:px-6 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-500 text-xl mb-4">{error}</p>
          <Link
            to={`/tv/${id}`}
            className="text-blue-500 hover:text-blue-400"
          >
            Go Back
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen bg-black text-white ${isFullscreen ? 'overflow-hidden' : ''}`}>
      <div className={`${isFullscreen ? 'max-w-full' : 'pt-20 md:pt-24 px-4 md:px-6 max-w-7xl mx-auto'}`}>
        {/* Back button - hide in fullscreen */}
        {!isFullscreen && (
          <Link
            to={`/${isMovie ? "movie" : "tv"}/${id}`}
            className="mb-6 inline-flex items-center text-blue-500 hover:text-blue-400 transition group"
          >
            <svg className="w-5 h-5 mr-2 transform group-hover:-translate-x-1 transition" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Details
          </Link>
        )}

        {/* Main content */}
        <div className={`flex flex-col ${isFullscreen ? '' : 'lg:flex-row gap-6'}`}>
          {/* Player Section */}
          <div className={`${isFullscreen ? 'w-full h-screen' : 'lg:w-3/4'}`}>
            <div 
              ref={playerContainerRef}
              className={`relative bg-black ${isFullscreen ? 'h-full' : 'rounded-xl overflow-hidden'}`}
              onMouseMove={handleMouseMove}
              onMouseLeave={() => isFullscreen && setShowControls(false)}
            >
              {/* Player container */}
              <div className="relative w-full h-full">
                {/* Loading indicator */}
                {playerLoading && (
                  <div className="absolute inset-0 flex items-center justify-center bg-zinc-900 z-20">
                    <div className="text-center">
                      <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                      <p>Loading player...</p>
                    </div>
                  </div>
                )}

                {/* Iframe */}
                <div className={`${isFullscreen ? 'h-full' : 'relative pb-[62.5%] h-0'}`}>
                  <iframe
                    key={`${id}-${season}-${episode}`}
                    className={`${isFullscreen ? 'w-full h-full' : 'absolute top-0 left-0 w-full h-full'}`}
                    src={embedUrl}
                    frameBorder="0"
                    allow="autoplay; fullscreen; picture-in-picture"
                    allowFullScreen
                    onLoad={() => setPlayerLoading(false)}
                    title={`Watch ${isMovie ? 'movie' : 'show'} ${id}`}
                  ></iframe>
                </div>

                {/* Player Controls Overlay - Only in fullscreen */}
                {isFullscreen && (
                  <AnimatePresence>
                    {showControls && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-6 z-30"
                      >
                        <div className="flex items-center justify-between">
                          {/* Player Info */}
                          <div className="flex items-center gap-4">
                            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                            <span className="text-sm text-gray-300">
                              {isMovie ? 'Movie' : `${tvDetails?.name} - S${season}:E${episode}`}
                            </span>
                          </div>

                          {/* Controls */}
                          <div className="flex items-center gap-3">
                            {/* Fullscreen Exit Button */}
                            <button
                              onClick={toggleFullscreen}
                              className="p-2 hover:bg-white/20 rounded-lg transition group"
                              title="Exit fullscreen"
                            >
                              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20H5a2 2 0 01-2-2v-4m4 0l-4 4m0-4l4 4m8-12h4a2 2 0 012 2v4m0 0l-4-4m4 4l-4-4" />
                              </svg>
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}

                {/* Player Info Bar - Only when not in fullscreen */}
                {!isFullscreen && (
                  <div className="p-4 border-t border-zinc-800">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                        <span className="text-sm text-gray-400">
                          {isMovie ? 'Movie' : `S${season}:E${episode}`}
                        </span>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        {/* Fullscreen Button */}
                        <button
                          onClick={toggleFullscreen}
                          className="text-xs text-gray-200 hover:text-gray-100 flex items-center gap-1 px-2 py-1 rounded hover:bg-white/5 transition"
                          title="Enter fullscreen"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-5v4m0-4h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                          </svg>
                          <span className="hidden sm:inline">Fullscreen</span>
                        </button>

                       
                        
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Controls Section - Right Side (hide in fullscreen) */}
          {!isFullscreen && !isMovie && tvDetails && (
            <div className="lg:w-1/4">
              <div className="bg-zinc-900 rounded-xl p-6 sticky top-24">
                {/* Show Title */}
                <div className="mb-6">
                  <h2 className="text-xl font-bold text-white mb-1">{tvDetails.name}</h2>
                  <p className="text-sm text-gray-400">
                    {tvDetails.number_of_seasons} Season{tvDetails.number_of_seasons !== 1 ? 's' : ''} • {tvDetails.number_of_episodes} Episodes
                  </p>
                </div>

                {/* Season and Episode Controls */}
                <div className="space-y-6">
                  {/* Season Selector */}
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">
                      Select Season
                    </label>
                    <select
                      value={season}
                      onChange={(e) => {
                        setSeason(Number(e.target.value));
                        setEpisode(1);
                        setPlayerLoading(true);
                      }}
                      className="w-full bg-zinc-800 text-white px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none cursor-pointer"
                      style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%23999'%3E%3Cpath strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`,
                        backgroundRepeat: 'no-repeat',
                        backgroundPosition: 'right 1rem center',
                        backgroundSize: '1.5rem'
                      }}
                    >
                      {seasons.map(s => (
                        <option key={s.season_number} value={s.season_number}>
                          Season {s.season_number} {s.name !== `Season ${s.season_number}` ? `- ${s.name}` : ''} ({s.episode_count} ep)
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Episode Selector */}
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">
                      Select Episode
                    </label>
                    <select
                      value={episode}
                      onChange={(e) => {
                        setEpisode(Number(e.target.value));
                        setPlayerLoading(true);
                      }}
                      className="w-full bg-zinc-800 text-white px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none cursor-pointer"
                      style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%23999'%3E%3Cpath strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`,
                        backgroundRepeat: 'no-repeat',
                        backgroundPosition: 'right 1rem center',
                        backgroundSize: '1.5rem'
                      }}
                    >
                      {episodes.map(e => (
                        <option key={e} value={e}>Episode {e}</option>
                      ))}
                    </select>
                  </div>

                  {/* Current Selection Info */}
                  <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4">
                    <p className="text-sm text-blue-400 font-medium mb-1">Now Playing</p>
                    <p className="text-white font-semibold">Season {season}, Episode {episode}</p>
                    <p className="text-xs text-gray-400 mt-1">
                      {episodeCount} episodes in this season
                    </p>
                  </div>

                  {/* Quick Episode Navigation */}
                  <div className="pt-2">
                    <p className="text-xs text-gray-500 mb-2">Quick jump to episode</p>
                    <div className="flex flex-wrap gap-1">
                      {episodes.slice(0, 10).map(e => (
                        <button
                          key={e}
                          onClick={() => {
                            setEpisode(e);
                            setPlayerLoading(true);
                          }}
                          className={`w-8 h-8 rounded-lg text-xs font-medium transition ${
                            episode === e
                              ? 'bg-blue-500 text-white'
                              : 'bg-zinc-800 text-gray-400 hover:bg-zinc-700'
                          }`}
                        >
                          {e}
                        </button>
                      ))}
                      {episodes.length > 10 && (
                        <span className="text-xs text-gray-600 ml-1">+{episodes.length - 10}</span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Next Episode Button */}
                {episode < episodeCount && (
                  <button
                    onClick={() => {
                      setEpisode(episode + 1);
                      setPlayerLoading(true);
                    }}
                    className="w-full mt-6 bg-zinc-800 hover:bg-zinc-700 text-white font-medium py-3 px-4 rounded-lg transition flex items-center justify-center gap-2 group"
                  >
                    <span>Next Episode</span>
                    <svg className="w-4 h-4 transform group-hover:translate-x-1 transition" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Info message - Full width below (hide in fullscreen) */}
        {!isFullscreen && (
          <div className="mt-6 p-4 bg-zinc-900/50 rounded-lg text-sm text-gray-400">
            <ul className="flex flex-wrap gap-4">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                Using external  third party player
              </li>
              {!isMovie && (
                <>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
                    Auto-next episode enabled
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-yellow-500 rounded-full"></span>
                    Subtitles pre-configured
                  </li>
                </>
              )}
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-purple-500 rounded-full"></span>
                If video doesn't load, try refreshing
              </li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}