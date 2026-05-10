/* eslint-disable no-unused-vars */
import React from "react";
import { motion } from "framer-motion";
import { Heart, Github, Linkedin, Mail, ArrowUp } from "lucide-react";

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const navLinks = [
        { name: "Home", href: "#home" },
        { name: "About", href: "#about" },
        { name: "Services", href: "#services" },
        { name: "Projects", href: "#projects" },
        { name: "Contact", href: "#contact" },
    ];

    const socialLinks = [
        { icon: Github, href: "https://github.com/Avinashsharma01", label: "GitHub" },
        { icon: Linkedin, href: "https://www.linkedin.com/in/avinash-sharma-1a4251244/", label: "LinkedIn" },
        { icon: Mail, href: "mailto:avinashsharma31384@gmail.com", label: "Email" },
    ];

    return (
        <footer className="bg-gray-900 dark:bg-gray-950 text-white py-12 px-4 md:px-6 border-t border-gray-800">
            <div className="container mx-auto max-w-6xl">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
                    {/* Brand */}
                    <div className="text-center md:text-left">
                        <h3 className="text-xl font-bold bg-gradient-to-r from-teal-400 to-orange-400 bg-clip-text text-transparent mb-3">
                            Avinash Sharma
                        </h3>
                        <p className="text-gray-400 text-sm leading-relaxed max-w-xs mx-auto md:mx-0">
                            Full-Stack Developer building high-performance web applications
                            for startups and businesses. Available for freelance projects.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div className="text-center">
                        <h4 className="text-sm font-semibold text-gray-300 mb-4 uppercase tracking-wider">
                            Quick Links
                        </h4>
                        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
                            {navLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    onClick={(e) => {
                                        e.preventDefault();
                                        document.querySelector(link.href)?.scrollIntoView({ behavior: "smooth" });
                                    }}
                                    className="text-sm text-gray-400 hover:text-white transition-colors"
                                >
                                    {link.name}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Connect */}
                    <div className="text-center md:text-right">
                        <h4 className="text-sm font-semibold text-gray-300 mb-4 uppercase tracking-wider">
                            Connect
                        </h4>
                        <div className="flex justify-center md:justify-end gap-3 mb-3">
                            {socialLinks.map((social) => (
                                <a
                                    key={social.label}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-2.5 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors"
                                    aria-label={social.label}
                                >
                                    <social.icon size={16} />
                                </a>
                            ))}
                        </div>
                        <p className="text-xs text-gray-500">
                            Open to opportunities & collaborations
                        </p>
                    </div>
                </div>

                {/* Divider */}
                <div className="section-separator mb-6" />

                {/* Bottom */}
                <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-gray-500 text-xs flex items-center gap-1.5">
                        © {currentYear} Avinash Sharma. Built with
                        <Heart size={12} className="text-red-500" fill="currentColor" />
                        and React.
                    </p>

                    <button
                        onClick={scrollToTop}
                        className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-800 hover:bg-gray-700 rounded-lg text-xs text-gray-400 hover:text-white transition-all"
                        aria-label="Back to top"
                    >
                        <ArrowUp size={12} />
                        Back to Top
                    </button>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
