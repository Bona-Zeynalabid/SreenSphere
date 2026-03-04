import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useState } from "react";

export default function MovieCard({ item, type }) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  // Format date to get year
  const getYear = () => {
    const dateString = item?.release_date || item?.first_air_date;
    if (!dateString) return "N/A";
    return new Date(dateString).getFullYear();
  };

  // Get country (from production_countries or origin_country)
  const getCountry = () => {
    // Try to get from production_countries first
    if (item?.production_countries && item.production_countries.length > 0) {
      return item.production_countries[0].iso_3166_1;
    }
    // Fallback to origin_country for TV shows
    if (item?.origin_country && item.origin_country.length > 0) {
      return item.origin_country[0];
    }
    return null;
  };

  // Country flag emoji mapping (common countries)
  const getCountryFlag = (countryCode) => {
    const flags = {
      'US': '🇺🇸', 'GB': '🇬🇧', 'KR': '🇰🇷', 'JP': '🇯🇵', 
      'FR': '🇫🇷', 'DE': '🇩🇪', 'IT': '🇮🇹', 'ES': '🇪🇸',
      'CA': '🇨🇦', 'AU': '🇦🇺', 'IN': '🇮🇳', 'CN': '🇨🇳',
      'MX': '🇲🇽', 'BR': '🇧🇷', 'RU': '🇷🇺', 'ZA': '🇿🇦',
      'NG': '🇳🇬', 'GH': '🇬🇭', 'KE': '🇰🇪', 'EG': '🇪🇬'
    };
    return flags[countryCode] || '🌍'; // Default globe emoji
  };

  const countryCode = getCountry();
  const countryFlag = countryCode ? getCountryFlag(countryCode) : null;
  const year = getYear();

  // Default image for error cases
  const defaultImage = "https://via.placeholder.com/500x750?text=No+Image+Available";

  return (
    <motion.div
      whileHover={{ 
        scale: 1.08,
        transition: { duration: 0.2 }
      }}
      className="rounded-xl overflow-hidden
      bg-gradient-to-br from-zinc-900 to-zinc-800
      shadow-lg hover:shadow-2xl hover:shadow-blue-500/20
      transition-all duration-300
      border border-zinc-700/50 hover:border-blue-500/50
      group cursor-pointer"
    >
      <Link to={`/${type}/${item.id}`} className="block relative">
        {/* Poster Image Container */}
        <div className="relative aspect-[2/3] overflow-hidden bg-zinc-800">
          {/* Loading Skeleton */}
          {!imageLoaded && !imageError && (
            <div className="absolute inset-0 bg-gradient-to-r from-zinc-800 via-zinc-700 to-zinc-800 animate-pulse"></div>
          )}
          
          {/* Image */}
          <img
            src={imageError ? defaultImage : `https://image.tmdb.org/t/p/w500${item.poster_path}`}
            alt={item.title || item.name}
            className={`w-full h-full object-cover transition-all duration-500 
              ${imageLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-110'}
              group-hover:scale-110`}
            onLoad={() => setImageLoaded(true)}
            onError={() => setImageError(true)}
            loading="lazy"
          />

          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

          {/* Type Badge (Movie/TV) */}
          <div className="absolute top-2 left-2">
            <span className="px-2 py-1 text-xs font-semibold rounded-full 
              bg-black/60 backdrop-blur-sm text-white
              border border-white/20">
              {type === 'movie' ? '🎬 MOVIE' : '📺 TV'}
            </span>
          </div>

          {/* Rating Badge */}
          <div className="absolute top-2 right-2">
            <span className="px-2 py-1 text-xs font-bold rounded-full 
              bg-yellow-500/90 text-black
              flex items-center gap-1">
              <span>⭐</span>
              {item.vote_average?.toFixed(1) || 'N/A'}
            </span>
          </div>

          {/* Year & Country on Hover */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileHover={{ opacity: 1, y: 0 }}
            className="absolute bottom-0 left-0 right-0 p-3
              bg-gradient-to-t from-black via-black/80 to-transparent
              translate-y-full group-hover:translate-y-0 transition-transform duration-300"
          >
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2">
                {countryFlag && (
                  <span className="text-lg" title={countryCode}>
                    {countryFlag}
                  </span>
                )}
                <span className="text-white font-medium">
                  {year}
                </span>
              </div>
              <span className="text-yellow-400 font-semibold">
                {item.vote_count?.toLocaleString()} votes
              </span>
            </div>
          </motion.div>
        </div>

        {/* Content */}
        <div className="p-3 bg-gradient-to-br from-zinc-900 to-zinc-800">
          {/* Title */}
          <h2 className="font-bold text-sm sm:text-base text-white mb-2 line-clamp-2 
            group-hover:text-blue-400 transition-colors duration-300">
            {item.title || item.name}
          </h2>

          {/* Info Row */}
          <div className="flex items-center justify-between text-xs text-gray-400">
            {/* Year & Country (Always visible on mobile, hover on desktop) */}
            <div className="flex items-center gap-2">
              {countryFlag && (
                <span className="text-base hidden sm:inline" title={countryCode}>
                  {countryFlag}
                </span>
              )}
              <span className="font-medium">{year}</span>
            </div>

            {/* Language */}
            {item.original_language && (
              <span className="uppercase px-1.5 py-0.5 rounded bg-zinc-800 
                border border-zinc-700">
                {item.original_language}
              </span>
            )}
          </div>

          {/* Overview Preview (hidden on mobile) */}
         
          {/* Hover Indicator */}
          <div className="mt-2 flex items-center justify-end text-xs text-blue-400 
            opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <span>View details</span>
            <svg className="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform" 
              fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}