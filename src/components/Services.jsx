/* eslint-disable no-unused-vars */
import React from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
    Globe,
    Layers,
    Rocket,
    Palette,
    RefreshCw,
    ArrowRight,
} from "lucide-react";

const Services = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-50px" });

    const services = [
        {
            icon: Globe,
            title: "Business Websites",
            description:
                "Professional, responsive websites that establish your online presence and convert visitors into customers.",
            features: ["SEO Optimized", "Mobile-First", "Fast Loading"],
        },
        {
            icon: Layers,
            title: "Full-Stack Web Apps",
            description:
                "End-to-end web applications with secure backends, real-time features, and scalable architecture.",
            features: ["MERN Stack", "REST APIs", "Authentication"],
        },
        {
            icon: Rocket,
            title: "Landing Pages",
            description:
                "High-converting landing pages designed to capture leads and drive business growth.",
            features: ["Conversion-Focused", "A/B Ready", "Analytics"],
        },
        {
            icon: Palette,
            title: "Portfolio Websites",
            description:
                "Stunning personal portfolios that showcase your work and help you stand out from the crowd.",
            features: ["Interactive", "Animated", "Modern Design"],
        },
        {
            icon: RefreshCw,
            title: "Website Redesign",
            description:
                "Transform outdated websites into modern, performant experiences that users actually enjoy.",
            features: ["Performance Audit", "UI/UX Refresh", "Migration"],
        },
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.12 },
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

    return (
        <section
            id="services"
            className="py-20 md:py-28 px-4 md:px-6"
        >
            <motion.div
                ref={ref}
                variants={containerVariants}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                className="container mx-auto max-w-6xl"
            >
                {/* Section header */}
                <motion.div
                    variants={itemVariants}
                    className="text-center mb-16"
                >
                    <span className="section-subtitle text-teal-600 dark:text-teal-400 mb-3 block">
                        What I Offer
                    </span>
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
                        Services I{" "}
                        <span className="bg-gradient-to-r from-teal-500 to-orange-500 bg-clip-text text-transparent">
                            Provide
                        </span>
                    </h2>
                    <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                        From simple landing pages to complex web applications — I deliver
                        production-ready solutions tailored to your business
                    </p>
                </motion.div>

                {/* Services grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {services.map((service, index) => (
                        <motion.div
                            key={service.title}
                            variants={itemVariants}
                            className="group relative bg-white dark:bg-gray-800/60 rounded-2xl p-6 md:p-7 border border-gray-100 dark:border-gray-700/50 hover:border-teal-500/30 dark:hover:border-teal-500/20 transition-all duration-300 hover:shadow-lg hover:shadow-teal-500/5"
                        >
                            {/* Icon */}
                            <div className="w-12 h-12 bg-gradient-to-br from-teal-500/10 to-orange-500/10 dark:from-teal-500/15 dark:to-orange-500/15 rounded-xl flex items-center justify-center mb-5 group-hover:scale-105 transition-transform">
                                <service.icon className="w-6 h-6 text-teal-600 dark:text-teal-400" />
                            </div>

                            {/* Content */}
                            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                                {service.title}
                            </h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
                                {service.description}
                            </p>

                            {/* Feature tags */}
                            <div className="flex flex-wrap gap-2">
                                {service.features.map((feature) => (
                                    <span
                                        key={feature}
                                        className="text-xs font-medium px-2.5 py-1 bg-gray-50 dark:bg-gray-700/50 text-gray-600 dark:text-gray-400 rounded-md"
                                    >
                                        {feature}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* CTA */}
                <motion.div
                    variants={itemVariants}
                    className="text-center mt-12"
                >
                    <motion.a
                        href="#contact"
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        className="group inline-flex items-center gap-2 bg-gradient-to-r from-teal-500 to-orange-500 text-white px-7 py-3.5 rounded-full font-semibold shadow-lg shadow-teal-500/20 hover:shadow-xl hover:shadow-teal-500/30 transition-all"
                    >
                        Discuss Your Project
                        <ArrowRight size={18} className="group-hover:translate-x-0.5 transition-transform" />
                    </motion.a>
                </motion.div>
            </motion.div>
        </section>
    );
};

export default Services;
