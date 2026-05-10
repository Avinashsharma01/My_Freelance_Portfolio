/* eslint-disable no-unused-vars */
import React from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Coffee, Music, Camera, Gamepad2, BookOpen, Plane } from "lucide-react";

const PersonalInterests = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });

    const interests = [
        // {
        //     icon: Coffee,
        //     title: "Coffee Enthusiast",
        //     description:
        //         "Love exploring different coffee brewing methods. Currently mastering the V60 pour-over technique.",
        //     color: "from-amber-500 to-orange-500",
        // },
        // {
        //     icon: Music,
        //     title: "Music Production",
        //     description:
        //         "Creating beats and melodies in my spare time. Working on my first lo-fi hip-hop album.",
        //     color: "from-purple-500 to-pink-500",
        // },
        // {
        //     icon: Camera,
        //     title: "Photography",
        //     description:
        //         "Capturing moments through street photography. Love the golden hour lighting in urban landscapes.",
        //     color: "from-blue-500 to-cyan-500",
        // },
        {
            icon: Gamepad2,
            title: "Gaming",
            description:
                "Strategy games and indie titles are my favorites. Currently building a retro gaming setup.",
            color: "from-green-500 to-emerald-500",
        },
        {
            icon: BookOpen,
            title: "Tech Blogging",
            description:
                "Writing about web development trends and sharing coding tutorials on my personal blog.",
            color: "from-indigo-500 to-purple-500",
        },
        {
            icon: Plane,
            title: "Travel Dreams",
            description:
                "Planning to visit tech hubs around the world. Next destination: Silicon Valley!",
            color: "from-rose-500 to-pink-500",
        },
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
            },
        },
    };

    const itemVariants = {
        hidden: { y: 50, opacity: 0, scale: 0.9 },
        visible: {
            y: 0,
            opacity: 1,
            scale: 1,
            transition: {
                duration: 0.6,
                ease: "easeOut",
            },
        },
    };

    return (
        <section
            id="interests"
            className="py-20 px-6 bg-gradient-to-br from-gray-50 to-teal-50 dark:from-gray-900 dark:to-teal-900"
        >
            <motion.div
                ref={ref}
                variants={containerVariants}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                className="container mx-auto max-w-6xl"
            >
                <motion.div
                    variants={itemVariants}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
                        Beyond{" "}
                        <span className="bg-gradient-to-r from-teal-500 to-orange-500 bg-clip-text text-transparent">
                            Code
                        </span>
                    </h2>
                    <p className="text-xl text-gray-600 dark:text-gray-400">
                        What drives my creativity and passion
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {interests.map((interest, index) => (
                        <motion.div
                            key={interest.title}
                            variants={itemVariants}
                            whileHover={{ scale: 1.05, rotate: 1 }}
                            className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all group"
                        >
                            <div
                                className={`w-12 h-12 rounded-lg bg-gradient-to-r ${interest.color} flex items-center justify-center mb-4 group-hover:rotate-12 transition-transform`}
                            >
                                <interest.icon className="w-6 h-6 text-white" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                                {interest.title}
                            </h3>
                            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                                {interest.description}
                            </p>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    variants={itemVariants}
                    className="text-center mt-16"
                >
                    <div className="bg-gradient-to-r from-teal-500 to-orange-500 rounded-2xl p-8 text-white">
                        <h3 className="text-2xl font-bold mb-4">
                            Life Philosophy
                        </h3>
                        <p className="text-lg italic">
                            "Code is poetry, bugs are just unexpected plot
                            twists, and every project is a new adventure waiting
                            to unfold."
                        </p>
                    </div>
                </motion.div>
            </motion.div>
        </section>
    );
};

export default PersonalInterests;
