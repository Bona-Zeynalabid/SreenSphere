import { FaTelegram, FaInstagram, FaGithub, FaLinkedin, FaHeart } from "react-icons/fa";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";

export default function Footer() {
  const [year] = useState(new Date().getFullYear());
  const [visitorCount, setVisitorCount] = useState(0);

  // Simulate visitor count (you can replace with actual API)
  useEffect(() => {
    const count = Math.floor(Math.random() * 10000) + 1000;
    setVisitorCount(count);
  }, []);

  const socialLinks = [
    { 
      icon: FaTelegram, 
      href: "https://t.me/Sabanbon_pro", 
      label: "Telegram",
      color: "hover:text-[#0088cc]"
    },
    { 
      icon: FaInstagram, 
      href: "https://instagram.com/bonex_pro7", 
      label: "Instagram",
      color: "hover:text-[#E4405F]"
    },
    { 
      icon: FaGithub, 
      href: "https://github.com/bona-zeynalabid", 
      label: "GitHub",
      color: "hover:text-[#333] dark:hover:text-white"
    },
    { 
      icon: FaLinkedin, 
      href: "https://www.linkedin.com/in/bona-zeynalabid-00085833a", 
      label: "LinkedIn",
      color: "hover:text-[#0077B5]"
    }
  ];

  

  return (
    <footer className="relative mt-20 overflow-hidden">
      {/* Animated Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-100 via-gray-50 to-white 
        dark:from-black dark:via-zinc-900 dark:to-black
        animate-gradient-shift"></div>
      
      {/* Glowing Orbs */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-blue-500/20 dark:bg-blue-500/10 
        rounded-full filter blur-3xl animate-pulse"></div>
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-purple-500/20 dark:bg-purple-500/10 
        rounded-full filter blur-3xl animate-pulse animation-delay-2000"></div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        {/* Top Section with Gradient Line */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"></div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
          {/* Brand Section - 5 columns on desktop */}
          <div className="md:col-span-5 space-y-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 
                bg-clip-text text-transparent inline-block">
                ScreenSphere
              </h2>
              <div className="flex items-center gap-2 mt-2">
                <div className="w-12 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"></div>
                <span className="text-sm text-gray-500 dark:text-gray-400">Streaming Platform</span>
              </div>
            </motion.div>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
              className="text-sm md:text-base text-gray-600 dark:text-gray-400 leading-relaxed"
            >
             Welcome to ScreenSphere your universe of movies and TV shows.
From the latest trending blockbusters to binge-worthy series, explore endless entertainment in one beautifully designed space. Fast, smooth, and immersive — ScreenSphere transforms the way you stream.
            </motion.p>

            {/* Stats */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              className="flex items-center gap-4 pt-2"
            >
              <div className="flex -space-x-2">
                {[2,7,3,18].map((i) => (
                  <div key={i} className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 
                    border-2 border-white dark:border-zinc-900 flex items-center justify-center text-xs text-white font-bold">
                    {String.fromCharCode(64 + i)}
                  </div>
                ))}
              </div>
              <div className="text-sm">
                <span className="font-bold text-gray-900 dark:text-white">{visitorCount.toLocaleString()}+</span>
                <span className="text-gray-500 dark:text-gray-400 ml-1">active users</span>
              </div>
            </motion.div>
          </div>

          {/* Links Section - 3 columns on desktop */}
          <div className="md:col-span-3">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              viewport={{ once: true }}
            >
             
               
               
            </motion.div>
          </div>

          {/* Social Section - 4 columns on desktop */}
          <div className="md:col-span-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white 
                flex items-center gap-2">
                <span className="w-8 h-0.5 bg-purple-500 rounded-full"></span>
                Connect With Me
              </h3>
              
              <div className="flex flex-wrap gap-3 mb-6">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: 0.5 + (index * 0.1) }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    whileTap={{ scale: 0.95 }}
                    className={`w-12 h-12 rounded-xl bg-white dark:bg-zinc-800 
                      shadow-lg hover:shadow-xl
                      flex items-center justify-center text-xl
                      text-gray-700 dark:text-gray-300
                      ${social.color} border border-gray-200 dark:border-zinc-700
                      hover:border-transparent transition-all duration-300
                      group relative`}
                    aria-label={social.label}
                  >
                    <social.icon />
                    
                    {/* Tooltip */}
                    <span className="absolute -top-8 left-1/2 transform -translate-x-1/2 
                      bg-gray-900 dark:bg-white text-white dark:text-gray-900 
                      text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 
                      transition-opacity duration-300 whitespace-nowrap">
                      {social.label}
                    </span>
                  </motion.a>
                ))}
              </div>

           
            </motion.div>
          </div>
        </div>

        {/* Bottom Bar */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          viewport={{ once: true }}
          className="relative mt-12 pt-6 border-t border-gray-300 dark:border-zinc-800"
        >
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-2">
              <span>© {year} ScreenSphere.</span>
              <span className="hidden sm:inline">•</span>
              <span className="flex items-center gap-1">
                Developed by 
                <p  className="text-gray-400 hover:text-blue-400 font-medium">
                   Bona Zeynalabid
                </p>
              </span>
            </div>
            
            
          </div>

          {/* Back to Top Button */}
          <motion.button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="absolute -top-5 right-0 sm:right-10 
              w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-500
              text-white shadow-lg hover:shadow-xl
              flex items-center justify-center
              border-2 border-white dark:border-zinc-900"
            aria-label="Back to top"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
            </svg>
          </motion.button>
        </motion.div>
      </div>
    </footer>
  );
}