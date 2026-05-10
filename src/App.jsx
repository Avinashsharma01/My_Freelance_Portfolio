/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronUp } from "lucide-react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Internship from "./components/Internship";
import Work from "./components/Work";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import BlueprintSalesPage from "./components/BlueprintSalesPage";
import ParticleBackground from "./components/ParticleBackground";
import MachineCodingOne from "./components/MachineCodingOne";
import MachineCodingTwo from "./components/MachineCodingTwo";
import NotFound from "./components/NoteFound";

const App = () => {
  const location = useLocation();
  const [darkMode, setDarkMode] = useState(true);
  const [loading, setLoading] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const savedMode = localStorage.getItem("darkMode");
    if (savedMode) {
      setDarkMode(JSON.parse(savedMode));
    } else {
      const prefersDark = window.matchMedia(
        "(prefers-color-scheme: dark)",
      ).matches;
      setDarkMode(prefersDark);
    }

    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem("darkMode", JSON.stringify(darkMode));
  }, [darkMode]);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / totalHeight) * 100;
      setScrollProgress(progress);
      setShowBackToTop(window.scrollY > 500);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";
    return () => {
      document.documentElement.style.scrollBehavior = "auto";
    };
  }, []);

  const isBlueprintRoute = location.pathname === "/blueprint";

  return (
    <div
      className={`min-h-screen transition-colors duration-500 ${
        darkMode ? "dark" : ""
      }`}
    >
      <AnimatePresence mode="wait">
        {loading ? (
          <motion.div
            key="loading"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 bg-white dark:bg-gray-950 flex items-center justify-center z-50"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-center"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="w-12 h-12 mx-auto mb-4 border-2 border-teal-500 border-t-transparent rounded-full"
              />
              <motion.h2
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-xl font-bold bg-gradient-to-r from-teal-500 to-orange-500 bg-clip-text text-transparent"
              >
                AS.
              </motion.h2>
            </motion.div>
          </motion.div>
        ) : (
          <motion.div
            key="main"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="bg-white dark:bg-gray-950 text-gray-900 dark:text-white overflow-x-hidden relative"
          >
            {/* Particle Background */}
            <ParticleBackground darkMode={darkMode} />

            {/* Scroll Progress Bar */}
            {!isBlueprintRoute && (
              <motion.div
                className="fixed top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-teal-500 to-orange-500 z-[60] origin-left"
                style={{ scaleX: scrollProgress / 100 }}
                initial={{ scaleX: 0 }}
              />
            )}

            <Routes>
              <Route path="/blueprint" element={<BlueprintSalesPage />} />
              <Route
                path="/"
                element={
                  <>
                    <Header
                      darkMode={darkMode}
                      toggleDarkMode={toggleDarkMode}
                    />
                    <main>
                      <Hero />
                      <About />
                      <Services />
                      <Skills />
                      <Projects />
                      <Internship />
                      <Work />
                      <Contact />
                    </main>
                    <Footer />
                  </>
                }
              />
              <Route path="/codeone" element={<MachineCodingOne />} />
              <Route path="/codetwo" element={<MachineCodingTwo />} />
              <Route path="/*" element={<NotFound />} />
            </Routes>

            {/* Back to Top Button */}
            <AnimatePresence>
              {showBackToTop && !isBlueprintRoute && (
                <motion.button
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={scrollToTop}
                  className="fixed bottom-8 right-8 p-3 bg-gradient-to-r from-teal-500 to-orange-500 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 z-40"
                  aria-label="Back to top"
                >
                  <ChevronUp size={20} />
                </motion.button>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
