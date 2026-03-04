import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";

import Home from "../pages/Home";
import Movies from "../pages/Movies";
import TVShows from "../pages/TVShows";
import Detail from "../pages/Detail";
import Watch from "../pages/Watch";
import History from "../pages/History";

export default function AppRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/movies" element={<Movies />} />
        <Route path="/tv" element={<TVShows />} />
        <Route path="/history" element={<History />} />
        <Route path="/movie/:id" element={<Detail />} />
        <Route path="/tv/:id" element={<Detail />} />
        <Route path="/watch/movie/:id" element={<Watch />} />
        <Route path="/watch/tv/:id" element={<Watch />} />
      </Routes>
    </AnimatePresence>
  );
}