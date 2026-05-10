/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Menu, X, Moon, Sun, ArrowRight } from "lucide-react";

const Header = ({ darkMode, toggleDarkMode }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState("home");

    const navItems = [
        { name: "Home", href: "#home" },
        { name: "About", href: "#about" },
        { name: "Services", href: "#services" },
        { name: "Skills", href: "#skills" },
        { name: "Projects", href: "#projects" },
        { name: "Experience", href: "#internship" },
        { name: "Work", href: "#work" },
        { name: "Contact", href: "#contact" },
    ];

    const sectionItems = navItems.filter((item) => !item.href.startsWith("/"));
    const MotionLink = motion(Link);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);

            const sections = sectionItems.map((item) => item.href.substring(1));
            const scrollPosition = window.scrollY + 150;

            for (let i = sections.length - 1; i >= 0; i--) {
                const section = document.getElementById(sections[i]);
                if (section && section.offsetTop <= scrollPosition) {
                    setActiveSection(sections[i]);
                    break;
                }
            }
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const handleNavClick = (href) => {
        setIsOpen(false);
        if (href.startsWith("/")) return;
        setTimeout(() => {
            const element = document.querySelector(href);
            if (element) {
                element.scrollIntoView({ behavior: "smooth" });
            }
        }, 100);
    };

    return (
        <motion.header
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
                scrolled || isOpen
                    ? "bg-white/85 dark:bg-gray-900/85 backdrop-blur-xl shadow-sm border-b border-gray-200/50 dark:border-gray-700/30"
                    : "bg-transparent"
            }`}
        >
            <nav className="container mx-auto px-6 py-3.5">
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <motion.a
                        href="#home"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-xl font-bold bg-gradient-to-r from-teal-500 to-orange-500 bg-clip-text text-transparent"
                        onClick={(e) => {
                            e.preventDefault();
                            window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                    >
                        AS.
                    </motion.a>

                    {/* Desktop Navigation */}
                    <div className="hidden xl:flex items-center gap-1">
                        {navItems.map((item) => {
                            const isActive = activeSection === item.href.substring(1);
                            const isRoute = item.href.startsWith("/");

                            if (isRoute) {
                                return (
                                    <MotionLink
                                        key={item.name}
                                        to={item.href}
                                        onClick={() => setIsOpen(false)}
                                        className="relative text-sm px-3 py-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors font-medium"
                                    >
                                        {item.name}
                                    </MotionLink>
                                );
                            }

                            return (
                                <a
                                    key={item.name}
                                    href={item.href}
                                    onClick={(e) => {
                                        e.preventDefault();
                                        const element = document.querySelector(item.href);
                                        if (element) {
                                            element.scrollIntoView({ behavior: "smooth" });
                                        }
                                    }}
                                    className={`relative text-sm px-3 py-2 transition-colors font-medium ${
                                        isActive
                                            ? "text-teal-600 dark:text-teal-400"
                                            : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                                    }`}
                                >
                                    {item.name}
                                    {isActive && (
                                        <motion.div
                                            layoutId="navIndicator"
                                            className="absolute bottom-0 left-3 right-3 h-0.5 bg-gradient-to-r from-teal-500 to-orange-500 rounded-full"
                                            initial={false}
                                            transition={{
                                                type: "spring",
                                                stiffness: 400,
                                                damping: 30,
                                            }}
                                        />
                                    )}
                                </a>
                            );
                        })}
                    </div>

                    {/* Right side controls */}
                    <div className="flex items-center gap-3">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={toggleDarkMode}
                            className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
                            aria-label="Toggle dark mode"
                        >
                            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
                        </motion.button>

                        {/* Hire Me CTA — desktop only */}
                        <motion.a
                            href="#contact"
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                            onClick={(e) => {
                                e.preventDefault();
                                document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
                            }}
                            className="hidden xl:flex items-center gap-1.5 bg-gradient-to-r from-teal-500 to-orange-500 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:shadow-md hover:shadow-teal-500/20 transition-all"
                        >
                            Hire Me
                            <ArrowRight size={14} />
                        </motion.a>

                        {/* Mobile menu button */}
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="xl:hidden p-2 text-gray-600 dark:text-gray-400"
                            aria-label="Toggle menu"
                        >
                            {isOpen ? <X size={22} /> : <Menu size={22} />}
                        </button>
                    </div>
                </div>

                {/* Mobile Navigation Menu */}
                <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{
                        opacity: isOpen ? 1 : 0,
                        height: isOpen ? "auto" : 0,
                    }}
                    transition={{ duration: 0.2 }}
                    className="xl:hidden overflow-hidden"
                >
                    <div className="pt-4 pb-6 space-y-1">
                        {navItems.map((item) => {
                            const isActive = activeSection === item.href.substring(1);
                            const isRoute = item.href.startsWith("/");

                            const mobileClassName = `block py-2.5 px-4 rounded-lg transition-all text-sm font-medium ${
                                isActive
                                    ? "bg-teal-500/10 dark:bg-teal-500/15 text-teal-600 dark:text-teal-400 border-l-2 border-teal-500"
                                    : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-800/50"
                            }`;

                            if (isRoute) {
                                return (
                                    <Link
                                        key={item.name}
                                        to={item.href}
                                        onClick={() => setIsOpen(false)}
                                        className={mobileClassName}
                                    >
                                        {item.name}
                                    </Link>
                                );
                            }

                            return (
                                <a
                                    key={item.name}
                                    href={item.href}
                                    onClick={(e) => {
                                        e.preventDefault();
                                        handleNavClick(item.href);
                                    }}
                                    className={mobileClassName}
                                >
                                    {item.name}
                                </a>
                            );
                        })}

                        {/* Mobile Hire Me CTA */}
                        <a
                            href="#contact"
                            onClick={(e) => {
                                e.preventDefault();
                                handleNavClick("#contact");
                            }}
                            className="block mt-3 text-center bg-gradient-to-r from-teal-500 to-orange-500 text-white py-2.5 rounded-lg text-sm font-semibold"
                        >
                            Hire Me →
                        </a>
                    </div>
                </motion.div>
            </nav>
        </motion.header>
    );
};

export default Header;
