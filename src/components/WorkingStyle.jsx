/* eslint-disable no-unused-vars */
import React, { useState } from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Code2, Lightbulb, Rocket, Target } from "lucide-react";

const WorkingStyle = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });
    const [activeTab, setActiveTab] = useState("process");

    const workingStyle = {
        process: {
            title: "My Development Process",
            icon: Code2,
            color: "from-blue-500 to-cyan-500",
            content: [
                {
                    step: "01",
                    title: "Research & Planning",
                    description:
                        "I start by understanding the problem deeply, researching best practices, and planning the architecture.",
                    detail: "User interviews, competitor analysis, technology stack selection",
                },
                {
                    step: "02",
                    title: "Design & Prototype",
                    description:
                        "Creating wireframes, designing user interfaces, and building interactive prototypes.",
                    detail: "Figma designs, user flow diagrams, clickable prototypes",
                },
                {
                    step: "03",
                    title: "Development & Testing",
                    description:
                        "Writing clean, scalable code with comprehensive testing throughout the development cycle.",
                    detail: "TDD approach, code reviews, automated testing",
                },
                {
                    step: "04",
                    title: "Deploy & Iterate",
                    description:
                        "Deploying to production, monitoring performance, and iterating based on user feedback.",
                    detail: "CI/CD pipelines, performance monitoring, user feedback integration",
                },
            ],
        },
        philosophy: {
            title: "Development Philosophy",
            icon: Lightbulb,
            color: "from-purple-500 to-pink-500",
            content: [
                {
                    principle: "User-Centric Design",
                    description:
                        "Every line of code should serve the end user. I prioritize user experience over technical complexity.",
                    example:
                        "Building intuitive interfaces that my grandmother could use",
                },
                {
                    principle: "Clean Code Advocate",
                    description:
                        "Code is read more than it's written. I focus on readability, maintainability, and documentation.",
                    example:
                        "Following SOLID principles and writing self-documenting code",
                },
                {
                    principle: "Continuous Learning",
                    description:
                        "Technology evolves rapidly. I dedicate time weekly to learning new technologies and improving skills.",
                    example:
                        "Currently exploring AI integration in web development",
                },
                {
                    principle: "Collaborative Spirit",
                    description:
                        "Great software is built by great teams. I believe in knowledge sharing and collective problem-solving.",
                    example:
                        "Mentoring junior developers and contributing to open source",
                },
            ],
        },
        goals: {
            title: "Future Aspirations",
            icon: Target,
            color: "from-green-500 to-emerald-500",
            content: [
                {
                    timeframe: "Next 6 Months",
                    goal: "Master Advanced React Patterns",
                    description:
                        "Deep dive into React performance optimization, custom hooks, and state management patterns.",
                    action: "Building a complex dashboard application with advanced React patterns",
                },
                {
                    timeframe: "Next Year",
                    goal: "Full-Stack Architecture Expert",
                    description:
                        "Become proficient in microservices architecture, Docker, and cloud deployment strategies.",
                    action: "Designing and implementing scalable e-commerce platform",
                },
                {
                    timeframe: "2-3 Years",
                    goal: "Tech Team Leadership",
                    description:
                        "Lead development teams while maintaining hands-on coding involvement.",
                    action: "Developing leadership skills through mentoring and project management",
                },
                {
                    timeframe: "Long-term Vision",
                    goal: "Innovative Product Creator",
                    description:
                        "Build products that solve real-world problems and positively impact people's lives.",
                    action: "Working on AI-powered educational platform for underserved communities",
                },
            ],
        },
    };

    const tabs = [
        { id: "process", label: "My Process", icon: Code2 },
        { id: "philosophy", label: "Philosophy", icon: Lightbulb },
        { id: "goals", label: "Future Goals", icon: Target },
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
        hidden: { y: 30, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                duration: 0.6,
                ease: "easeOut",
            },
        },
    };

    const currentContent = workingStyle[activeTab];

    return (
        <section
            id="working-style"
            className="py-20 px-6 bg-gray-50 dark:bg-gray-900"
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
                        How I{" "}
                        <span className="bg-gradient-to-r from-teal-500 to-orange-500 bg-clip-text text-transparent">
                            Work
                        </span>
                    </h2>
                    <p className="text-xl text-gray-600 dark:text-gray-400">
                        My approach to building great software
                    </p>
                </motion.div>

                {/* Tab Navigation */}
                <motion.div
                    variants={itemVariants}
                    className="flex flex-wrap justify-center gap-4 mb-12"
                >
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`flex items-center gap-2 px-6 py-3 rounded-full font-semibold transition-all ${
                                activeTab === tab.id
                                    ? "bg-gradient-to-r from-teal-500 to-orange-500 text-white shadow-lg"
                                    : "bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:shadow-md"
                            }`}
                        >
                            <tab.icon size={20} />
                            {tab.label}
                        </button>
                    ))}
                </motion.div>

                {/* Content */}
                <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl"
                >
                    <div className="flex items-center gap-4 mb-8">
                        <div
                            className={`p-3 rounded-lg bg-gradient-to-r ${currentContent.color}`}
                        >
                            <currentContent.icon className="w-6 h-6 text-white" />
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                            {currentContent.title}
                        </h3>
                    </div>

                    {/* Process Steps */}
                    {activeTab === "process" && (
                        <div className="space-y-8">
                            {currentContent.content.map((step, index) => (
                                <motion.div
                                    key={step.step}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                    className="flex gap-6 items-start"
                                >
                                    <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-teal-500 to-orange-500 rounded-full flex items-center justify-center text-white font-bold">
                                        {step.step}
                                    </div>
                                    <div className="flex-1">
                                        <h4 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                                            {step.title}
                                        </h4>
                                        <p className="text-gray-700 dark:text-gray-300 mb-2">
                                            {step.description}
                                        </p>
                                        <p className="text-sm text-teal-600 dark:text-teal-400 italic">
                                            {step.detail}
                                        </p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    )}

                    {/* Philosophy Principles */}
                    {activeTab === "philosophy" && (
                        <div className="grid md:grid-cols-2 gap-6">
                            {currentContent.content.map((principle, index) => (
                                <motion.div
                                    key={principle.principle}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: index * 0.1 }}
                                    className="p-6 border border-gray-200 dark:border-gray-700 rounded-xl hover:shadow-lg transition-all"
                                >
                                    <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                                        {principle.principle}
                                    </h4>
                                    <p className="text-gray-700 dark:text-gray-300 mb-3">
                                        {principle.description}
                                    </p>
                                    <p className="text-sm text-purple-600 dark:text-purple-400 italic">
                                        "{principle.example}"
                                    </p>
                                </motion.div>
                            ))}
                        </div>
                    )}

                    {/* Future Goals */}
                    {activeTab === "goals" && (
                        <div className="space-y-6">
                            {currentContent.content.map((goal, index) => (
                                <motion.div
                                    key={goal.timeframe}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                    className="p-6 bg-gradient-to-r from-gray-50 to-teal-50 dark:from-gray-700 dark:to-teal-900/20 rounded-xl"
                                >
                                    <div className="flex items-center justify-between mb-3">
                                        <span className="text-sm font-medium text-teal-600 dark:text-teal-400 bg-teal-100 dark:bg-teal-900/30 px-3 py-1 rounded-full">
                                            {goal.timeframe}
                                        </span>
                                        <Rocket className="w-5 h-5 text-green-600" />
                                    </div>
                                    <h4 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                                        {goal.goal}
                                    </h4>
                                    <p className="text-gray-700 dark:text-gray-300 mb-3">
                                        {goal.description}
                                    </p>
                                    <p className="text-sm text-green-600 dark:text-green-400 font-medium">
                                        Action: {goal.action}
                                    </p>
                                </motion.div>
                            ))}
                        </div>
                    )}
                </motion.div>
            </motion.div>
        </section>
    );
};

export default WorkingStyle;
