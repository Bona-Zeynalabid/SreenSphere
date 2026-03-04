import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function HeroCarousel({ items }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % items.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [items]);

  if (!items.length) return null;

  const movie = items[index];

  return (
    <div className="relative h-[70vh] overflow-hidden rounded-2xl">
      <AnimatePresence mode="wait">
        <motion.img
          key={movie.id}
          src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`}
          className="absolute w-full h-full object-cover"
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
        />
      </AnimatePresence>

      <div className="absolute inset-0 bg-black/50 flex items-end p-10">
        <div>
          <h2 className="text-4xl font-bold text-white">
            {movie.title || movie.name}
          </h2>
          <p className="text-gray-200 mt-3 max-w-xl line-clamp-3">
            {movie.overview}
          </p>
        </div>
      </div>
    </div>
  );
}