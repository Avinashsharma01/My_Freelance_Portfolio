/* eslint-disable no-unused-vars */
import React from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
    ExternalLink,
    Github,
    Code,
    Database,
    MessageSquare,
    ShoppingCart,
    Link2,
    Star,
} from "lucide-react";

const Projects = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-50px" });

    const projects = [
        {
            title: "Academic Notes Management System",
            description:
                "Full-stack learning management system with role-based access control, file uploads, and real-time content filtering. Students access categorized notes while admins manage content through a dedicated dashboard.",
            icon: Database,
            tech: ["React", "Node.js", "Express", "MongoDB", "JWT", "Multer"],
            color: "from-teal-500 to-cyan-400",
            featured: true,
            features: [
                "Role-Based Authentication",
                "File Upload System",
                "Real-time Filtering",
                "Admin Dashboard",
            ],
            github: "https://github.com/Avinashsharma01",
            live: "#",
        },
        {
            title: "Student Marketplace",
            description:
                "Full-stack marketplace application with secure authentication, product listings, wishlists, real-time chat, and cloud-based image uploads. Features a modern responsive UI backed by robust RESTful APIs.",
            icon: ShoppingCart,
            tech: ["React", "Vite", "Node.js", "Express", "MongoDB", "Socket.IO", "Cloudinary"],
            color: "from-orange-500 to-amber-400",
            featured: true,
            features: [
                "Real-time Chat",
                "Product Listings",
                "Wishlists",
                "Cloud Image Uploads",
            ],
            github: "https://github.com/Avinashsharma01",
            live: "#",
        },
        {
            title: "Real-time Chat Application",
            description:
                "Instant messaging application built with MERN stack and Socket.IO. Features user authentication, live message updates, typing indicators, and a responsive interface.",
            icon: MessageSquare,
            tech: ["React", "Node.js", "Express", "MongoDB", "Socket.IO"],
            color: "from-green-500 to-emerald-500",
            featured: false,
            features: [
                "Instant Messaging",
                "User Authentication",
                "Live Updates",
                "Responsive UI",
            ],
            github: "https://github.com/Avinashsharma01",
            live: "#",
        },
        {
            title: "E-Commerce Platform",
            description:
                "Complete e-commerce solution with product catalog, shopping cart, checkout flow, user accounts, and order management. Built for scalability and performance.",
            icon: ShoppingCart,
            tech: ["React", "Node.js", "Express", "MongoDB"],
            color: "from-rose-500 to-pink-400",
            featured: false,
            features: [
                "Product Management",
                "Shopping Cart",
                "Checkout Flow",
                "Order Tracking",
            ],
            github: "https://github.com/Avinashsharma01",
            live: "#",
        },
        {
            title: "URL Shortener Service",
            description:
                "Scalable URL shortening service with custom short links, click analytics, and a clean dashboard for managing all your shortened URLs.",
            icon: Link2,
            tech: ["Node.js", "Express", "MongoDB", "Analytics"],
            color: "from-violet-500 to-purple-400",
            featured: false,
            features: [
                "Custom Short Links",
                "Click Analytics",
                "URL Management",
                "Dashboard",
            ],
            github: "https://github.com/Avinashsharma01",
            live: "#",
        },
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.15 },
        },
    };

    const itemVariants = {
        hidden: { y: 30, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                duration: 0.6,
                ease: [0.25, 0.46, 0.45, 0.94],
            },
        },
    };

    const featuredProjects = projects.filter((p) => p.featured);
    const otherProjects = projects.filter((p) => !p.featured);

    return (
        <section
            id="projects"
            className="py-20 md:py-28 px-4 md:px-6 bg-gray-50/50 dark:bg-gray-900/50"
        >
            <motion.div
                ref={ref}
                variants={containerVariants}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                className="container mx-auto max-w-6xl"
            >
                <motion.div variants={itemVariants} className="text-center mb-16">
                    <span className="section-subtitle text-teal-600 dark:text-teal-400 mb-3 block">
                        Portfolio
                    </span>
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
                        Featured{" "}
                        <span className="bg-gradient-to-r from-teal-500 to-orange-500 bg-clip-text text-transparent">
                            Projects
                        </span>
                    </h2>
                    <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                        Production-ready applications built with modern tech stacks
                    </p>
                </motion.div>

                {/* Featured projects — larger cards */}
                <div className="grid lg:grid-cols-2 gap-6 mb-8">
                    {featuredProjects.map((project) => (
                        <motion.div
                            key={project.title}
                            variants={itemVariants}
                            className="group relative bg-white dark:bg-gray-800/60 rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-700/50 hover:border-teal-500/30 dark:hover:border-teal-500/20 transition-all duration-300 hover:shadow-xl hover:shadow-teal-500/5"
                        >
                            {/* Featured badge */}
                            <div className="absolute top-4 right-4 z-10">
                                <span className="flex items-center gap-1 text-xs font-semibold bg-gradient-to-r from-teal-500 to-orange-500 text-white px-3 py-1 rounded-full">
                                    <Star size={12} fill="currentColor" />
                                    Featured
                                </span>
                            </div>

                            {/* Gradient top bar */}
                            <div className={`h-1 bg-gradient-to-r ${project.color}`} />

                            <div className="p-6 md:p-8">
                                <div className="flex items-start gap-4 mb-5">
                                    <div className={`p-3 rounded-xl bg-gradient-to-br ${project.color} shrink-0`}>
                                        <project.icon className="w-6 h-6 text-white" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">
                                            {project.title}
                                        </h3>
                                    </div>
                                </div>

                                <p className="text-gray-600 dark:text-gray-400 mb-5 leading-relaxed text-sm md:text-base">
                                    {project.description}
                                </p>

                                {/* Features */}
                                <div className="grid grid-cols-2 gap-2 mb-5">
                                    {project.features.map((feature) => (
                                        <div
                                            key={feature}
                                            className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400"
                                        >
                                            <div className="w-1.5 h-1.5 bg-teal-500 rounded-full shrink-0" />
                                            <span>{feature}</span>
                                        </div>
                                    ))}
                                </div>

                                {/* Tech stack */}
                                <div className="flex flex-wrap gap-1.5 mb-6">
                                    {project.tech.map((tech) => (
                                        <span
                                            key={tech}
                                            className="px-2.5 py-1 bg-gray-50 dark:bg-gray-700/50 text-gray-600 dark:text-gray-400 rounded-md text-xs font-medium"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>

                                {/* Action buttons */}
                                <div className="flex gap-3">
                                    <motion.a
                                        href={project.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        whileHover={{ scale: 1.03 }}
                                        whileTap={{ scale: 0.97 }}
                                        className="flex items-center gap-2 px-4 py-2.5 bg-gray-100 dark:bg-gray-700/60 text-gray-700 dark:text-gray-300 rounded-lg text-sm font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-all"
                                    >
                                        <Github size={16} />
                                        Source Code
                                    </motion.a>
                                    <motion.a
                                        href={project.live}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        whileHover={{ scale: 1.03 }}
                                        whileTap={{ scale: 0.97 }}
                                        className={`flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r ${project.color} text-white rounded-lg text-sm font-medium hover:shadow-lg transition-all`}
                                    >
                                        <ExternalLink size={16} />
                                        Live Demo
                                    </motion.a>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Other projects — compact grid */}
                <div className="grid md:grid-cols-3 gap-5 mb-12">
                    {otherProjects.map((project) => (
                        <motion.div
                            key={project.title}
                            variants={itemVariants}
                            className="group bg-white dark:bg-gray-800/60 rounded-xl overflow-hidden border border-gray-100 dark:border-gray-700/50 hover:border-teal-500/20 transition-all duration-300 hover:shadow-lg hover:shadow-teal-500/5"
                        >
                            <div className={`h-0.5 bg-gradient-to-r ${project.color}`} />
                            <div className="p-5 md:p-6">
                                <div className="flex items-center gap-3 mb-3">
                                    <div className={`p-2 rounded-lg bg-gradient-to-br ${project.color}`}>
                                        <project.icon className="w-4 h-4 text-white" />
                                    </div>
                                    <h3 className="text-base font-bold text-gray-900 dark:text-white">
                                        {project.title}
                                    </h3>
                                </div>

                                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 leading-relaxed line-clamp-3">
                                    {project.description}
                                </p>

                                <div className="flex flex-wrap gap-1.5 mb-4">
                                    {project.tech.slice(0, 4).map((tech) => (
                                        <span
                                            key={tech}
                                            className="px-2 py-0.5 bg-gray-50 dark:bg-gray-700/50 text-gray-500 dark:text-gray-400 rounded text-xs"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                    {project.tech.length > 4 && (
                                        <span className="px-2 py-0.5 text-gray-400 text-xs">
                                            +{project.tech.length - 4}
                                        </span>
                                    )}
                                </div>

                                <div className="flex gap-2">
                                    <a
                                        href={project.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-1.5 text-xs font-medium text-gray-500 dark:text-gray-400 hover:text-teal-600 dark:hover:text-teal-400 transition-colors"
                                    >
                                        <Github size={14} />
                                        Code
                                    </a>
                                    <span className="text-gray-300 dark:text-gray-600">·</span>
                                    <a
                                        href={project.live}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-1.5 text-xs font-medium text-gray-500 dark:text-gray-400 hover:text-teal-600 dark:hover:text-teal-400 transition-colors"
                                    >
                                        <ExternalLink size={14} />
                                        Demo
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* GitHub CTA */}
                <motion.div variants={itemVariants} className="text-center">
                    <div className="inline-flex flex-col items-center bg-white dark:bg-gray-800/60 rounded-2xl p-8 border border-gray-100 dark:border-gray-700/50">
                        <Code className="w-10 h-10 text-teal-500 mb-3" />
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                            More on GitHub
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mb-5 max-w-sm">
                            Check out my GitHub for more projects, contributions, and open-source work.
                        </p>
                        <motion.a
                            href="https://github.com/Avinashsharma01"
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                            className="inline-flex items-center gap-2 bg-gray-900 dark:bg-white text-white dark:text-gray-900 px-6 py-3 rounded-full text-sm font-semibold hover:shadow-lg transition-all"
                        >
                            <Github size={18} />
                            View All Projects
                        </motion.a>
                    </div>
                </motion.div>
            </motion.div>
        </section>
    );
};

export default Projects;
