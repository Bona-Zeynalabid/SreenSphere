import { motion } from "framer-motion";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import AppRoutes from "./routes/AppRoutes";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col 
    bg-white dark:bg-[#0f0f0f] 
    text-gray-900 dark:text-gray-100 
    transition-colors duration-500">

      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <motion.main
        className="flex-grow"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
      >
        <AppRoutes />
      </motion.main>

      {/* Footer */}
      <Footer />
    </div>
  );
}