import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

export default function Navbar() {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menu when route changes
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  const navLinks = [
    { path: "/", label: "Home", icon: "" },
    { path: "/movies", label: "Movies", icon: "" },
    { path: "/tv", label: "TV Shows", icon: "" },
    { path: "/history", label: "History", icon: "" }
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 100, damping: 20 }}
      className={`fixed top-0 left-0 right-0 w-full z-50 transition-all duration-500 ${
        scrolled 
          ? "bg-black/90 backdrop-blur-xl shadow-2xl" 
          : "bg-gradient-to-b from-black/80 via-black/50 to-transparent backdrop-blur-sm"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-20">
          
          {/* Logo - Left side */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="relative group z-50"
          >
            <Link to="/" className="flex items-center gap-2">
              <span className="text-2xl sm:text-3xl filter drop-shadow-lg 
                bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent
                font-bold">
                🎬
              </span>
              <span className="text-lg sm:text-xl md:text-2xl font-bold 
                bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 
                bg-clip-text text-transparent
                hover:from-blue-500 hover:via-purple-500 hover:to-pink-500 
                transition-all duration-300">
               ScreenSphere
              </span>
            </Link>
          </motion.div>

          {/* Desktop Navigation - Center (hidden on mobile) */}
          <div className="hidden md:flex items-center gap-1 absolute left-1/2 transform -translate-x-1/2">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="relative group px-4 py-2"
              >
                <motion.div
                  whileHover={{ y: -2 }}
                  whileTap={{ y: 0 }}
                  className={`flex items-center gap-2 text-sm font-medium
                    transition-all duration-300
                    ${location.pathname === link.path 
                      ? "text-blue-400" 
                      : "text-gray-300 hover:text-white"
                    }`}
                >
                  <span className="text-lg">{link.icon}</span>
                  <span>{link.label}</span>
                </motion.div>

                {/* Active indicator */}
                {location.pathname === link.path && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute bottom-0 left-0 right-0 h-0.5 
                      bg-gradient-to-r from-blue-500 to-purple-500 
                      rounded-full"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            ))}
          </div>

          {/* Right side - Empty spacer for desktop, contains burger on mobile */}
          <div className="flex items-center">
            {/* Mobile Menu Button - Right aligned */}
            <div className="md:hidden">
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="relative w-10 h-10 flex flex-col justify-center items-center gap-1.5
                  bg-white/10 backdrop-blur-sm rounded-lg border border-white/20
                  hover:bg-white/20 transition-all duration-300 z-50"
                aria-label="Toggle menu"
              >
                <motion.span 
                  animate={isMenuOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                  className="w-5 h-0.5 bg-white rounded-full block"
                />
                <motion.span 
                  animate={isMenuOpen ? { opacity: 0 } : { opacity: 1 }}
                  className="w-5 h-0.5 bg-white rounded-full block"
                />
                <motion.span 
                  animate={isMenuOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
                  className="w-5 h-0.5 bg-white rounded-full block"
                />
              </motion.button>
            </div>

            {/* Desktop spacer (empty) */}
            <div className="hidden md:block w-20"></div>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-40 md:hidden"
            />

            {/* Menu Panel - Slides from right */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-64 
                bg-gradient-to-b from-zinc-900 to-black
                border-l border-white/10 shadow-2xl z-50
                backdrop-blur-xl md:hidden"
            >
              {/* Menu Header */}
              <div className="p-6 border-b border-white/10">
                <h3 className="text-sm font-medium text-gray-400">MENU</h3>
              </div>

              {/* Menu Links */}
              <div className="p-4">
                {navLinks.map((link, index) => (
                  <motion.div
                    key={link.path}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Link
                      to={link.path}
                      onClick={() => setIsMenuOpen(false)}
                      className={`flex items-center gap-3 px-4 py-3 rounded-xl
                        transition-all duration-300 group
                        ${location.pathname === link.path 
                          ? "bg-gradient-to-r from-blue-500/20 to-purple-500/20 text-white" 
                          : "text-gray-400 hover:text-white hover:bg-white/5"
                        }`}
                    >
                      <span className="text-xl">{link.icon}</span>
                      <span className="font-medium">{link.label}</span>
                      
                      {location.pathname === link.path && (
                        <motion.div
                          layoutId="activeMobileIndicator"
                          className="ml-auto w-1.5 h-1.5 rounded-full 
                            bg-gradient-to-r from-blue-500 to-purple-500"
                        />
                      )}
                    </Link>
                  </motion.div>
                ))}
              </div>

              {/* Decorative elements */}
              <div className="absolute bottom-0 left-0 right-0 h-32 
                bg-gradient-to-t from-blue-500/10 to-transparent 
                pointer-events-none"></div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Scroll progress indicator */}
      {typeof window !== 'undefined' && (
        <motion.div 
          className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"
          style={{ 
            width: `${(window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100}%`
          }}
        />
      )}
    </motion.nav>
  );
}