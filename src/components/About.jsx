/* eslint-disable no-unused-vars */
import React from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import {
    GraduationCap,
    Award,
    Calendar,
    Code,
    ExternalLink,
    Briefcase,
    Layers,
    Zap,
} from "lucide-react";

const About = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-50px" });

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
                duration: 0.7,
                ease: [0.25, 0.46, 0.45, 0.94],
            },
        },
    };

    const stats = [
        { value: "2+", label: "Years Experience" },
        { value: "10+", label: "Projects Delivered" },
        { value: "500+", label: "DSA Problems" },
        { value: "25+", label: "Code Reviews" },
    ];

    const certificates = [
        {
            name: "Web Design — Coursera",
            link: "https://www.coursera.org/account/accomplishments/verify/7WGJV53T3TW9",
            verified: true,
        },
        {
            name: "Web Development",
            link: "https://res.cloudinary.com/drucek3tt/image/upload/v1753792588/IMG_20250626_140518_tuioku.jpg",
            verified: true,
        },
        {
            name: "DSA with Java — NPTEL",
            link: "https://archive.nptel.ac.in/content/noc/NOC23/SEM2/Ecertificates/106/noc23-cs85/Course/NPTEL23CS85S84200096620114397.pdf",
            verified: true,
        },
        {
            name: "Java — NPTEL",
            link: "https://archive.nptel.ac.in/content/noc/NOC24/SEM2/Ecertificates/106/noc24-cs105/Course/NPTEL24CS105S55560009703949914.pdf",
            verified: true,
        },
        {
            name: "Cloud Computing — NPTEL",
            link: "https://archive.nptel.ac.in/content/noc/NOC25/SEM1/Ecertificates/106/noc25-cs11/Course/NPTEL25CS11S95200035704231115.pdf",
            verified: true,
        },
        {
            name: "Startup Idea Pitching Competition",
            link: "https://res.cloudinary.com/drucek3tt/image/upload/v1753858341/StartUp_Pitch_compitition_dubpsf.jpg",
            verified: true,
        },
        {
            name: "ReferBuddy React Hackathon",
            link: "https://res.cloudinary.com/drucek3tt/image/upload/v1753857268/Avinash_Sharma_wh6cmg.png",
            verified: true,
        },
    ];

    const codingProfiles = [
        {
            platform: "LeetCode",
            username: "Avinash_Sharma0000",
            link: "https://leetcode.com/u/Avinash_Sharma0000/",
            stats: "500+ solved",
            color: "#FFA116",
        },
        {
            platform: "GeeksforGeeks",
            username: "avinashshaf71b",
            link: "https://www.geeksforgeeks.org/user/avinashshaf71b/",
            stats: "Institute rank #50",
            color: "#2F8D46",
        },
        {
            platform: "HackerRank",
            username: "avinashsharma311",
            link: "https://www.hackerrank.com/profile/avinashsharma311",
            stats: "5★ Java",
            color: "#2EC866",
        },
        {
            platform: "CodeChef",
            username: "avinashh0101",
            link: "https://www.codechef.com/users/avinashh0101",
            stats: "3★ rated",
            color: "#723D1C",
        },
        {
            platform: "Codeforces",
            username: "AvinashSharma01",
            link: "https://codeforces.com/profile/AvinashSharma01",
            stats: "Specialist",
            color: "#425E9C",
        },
    ];

    return (
        <section
            id="about"
            className="py-20 md:py-28 px-4 md:px-6 bg-gray-50/50 dark:bg-gray-900/50"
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
                        About Me
                    </span>
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
                        Building Software That{" "}
                        <span className="bg-gradient-to-r from-teal-500 to-orange-500 bg-clip-text text-transparent">
                            Drives Results
                        </span>
                    </h2>
                    <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                        Full-stack developer focused on turning ideas into production-ready applications
                    </p>
                </motion.div>

                {/* Stats strip */}
                <motion.div
                    variants={itemVariants}
                    className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16"
                >
                    {stats.map((stat) => (
                        <div
                            key={stat.label}
                            className="text-center p-5 bg-white dark:bg-gray-800/60 rounded-xl border border-gray-100 dark:border-gray-700/50"
                        >
                            <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-teal-500 to-orange-500 bg-clip-text text-transparent">
                                {stat.value}
                            </div>
                            <div className="text-sm text-gray-500 dark:text-gray-400 mt-1 font-medium">
                                {stat.label}
                            </div>
                        </div>
                    ))}
                </motion.div>

                <div className="grid lg:grid-cols-2 gap-10 items-start">
                    {/* Left column — narrative + education */}
                    <motion.div variants={itemVariants} className="space-y-6">
                        <div className="bg-white dark:bg-gray-800/60 rounded-2xl p-6 md:p-8 border border-gray-100 dark:border-gray-700/50">
                            <h3 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white mb-5">
                                My Approach
                            </h3>
                            <div className="space-y-4 text-gray-700 dark:text-gray-300 text-sm md:text-base leading-relaxed">
                                <p>
                                    I specialize in the <strong className="text-teal-600 dark:text-teal-400">MERN stack</strong> — building end-to-end web applications from database design to pixel-perfect frontends. My focus is on writing clean, maintainable code that actually ships and solves real problems.
                                </p>
                                <p>
                                    With hands-on experience in <strong className="text-gray-900 dark:text-white">production applications at EpiCircle</strong>, I've worked on real-time features using Socket.IO, complex state management across customer/partner/admin apps, and delivered features used by actual users daily.
                                </p>
                                <p>
                                    I understand that businesses need more than just code — they need <strong className="text-orange-600 dark:text-orange-400">reliable systems</strong> that scale, perform, and are built to evolve. That's what I deliver.
                                </p>
                            </div>
                        </div>

                        {/* Education */}
                        <div className="bg-white dark:bg-gray-800/60 rounded-xl p-5 md:p-6 border border-gray-100 dark:border-gray-700/50">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="p-2.5 bg-teal-500/10 dark:bg-teal-500/15 rounded-lg">
                                    <GraduationCap className="w-5 h-5 text-teal-600 dark:text-teal-400" />
                                </div>
                                <h4 className="text-lg font-semibold text-gray-900 dark:text-white">
                                    Education
                                </h4>
                            </div>
                            <p className="text-sm md:text-base text-gray-700 dark:text-gray-300 font-medium">
                                B.Tech in Information Technology
                            </p>
                            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                                Swami Vivekanand Subharti University, Meerut
                            </p>
                            <div className="flex items-center gap-2 mt-2 text-xs text-gray-400 dark:text-gray-500">
                                <Calendar size={13} />
                                <span>2022 – 2026</span>
                            </div>
                        </div>

                        {/* Core values */}
                        <div className="bg-gradient-to-br from-teal-500 to-orange-500 rounded-xl p-5 md:p-6 text-white">
                            <h4 className="text-lg font-semibold mb-3">What I Bring</h4>
                            <div className="grid grid-cols-2 gap-3 text-sm">
                                {[
                                    { icon: Code, text: "Clean Architecture" },
                                    { icon: Zap, text: "Fast Delivery" },
                                    { icon: Layers, text: "Scalable Systems" },
                                    { icon: Briefcase, text: "Business Mindset" },
                                ].map((item) => (
                                    <div key={item.text} className="flex items-center gap-2 bg-white/15 rounded-lg px-3 py-2">
                                        <item.icon size={14} />
                                        <span className="font-medium">{item.text}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.div>

                    {/* Right column — certifications + coding profiles */}
                    <motion.div variants={itemVariants} className="space-y-6">
                        {/* Certifications */}
                        <div className="bg-white dark:bg-gray-800/60 rounded-xl p-5 md:p-6 border border-gray-100 dark:border-gray-700/50">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="p-2.5 bg-orange-500/10 dark:bg-orange-500/15 rounded-lg">
                                    <Award className="w-5 h-5 text-orange-600 dark:text-orange-400" />
                                </div>
                                <h4 className="text-lg font-semibold text-gray-900 dark:text-white">
                                    Certifications
                                </h4>
                            </div>
                            <div className="space-y-2.5">
                                {certificates.map((cert, index) => (
                                    <div
                                        key={index}
                                        className="flex items-center justify-between gap-3 p-2.5 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/40 transition-colors group"
                                    >
                                        <div className="flex items-center gap-2 min-w-0 flex-1">
                                            <span className="text-sm text-gray-700 dark:text-gray-300 truncate">
                                                {cert.name}
                                            </span>
                                            {cert.verified && (
                                                <span className="text-[10px] bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 px-1.5 py-0.5 rounded font-medium shrink-0">
                                                    ✓
                                                </span>
                                            )}
                                        </div>
                                        <a
                                            href={cert.link}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-xs text-teal-600 dark:text-teal-400 hover:text-teal-700 font-medium shrink-0 opacity-0 group-hover:opacity-100 transition-opacity"
                                        >
                                            View →
                                        </a>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Coding Profiles */}
                        <div className="bg-white dark:bg-gray-800/60 rounded-xl p-5 md:p-6 border border-gray-100 dark:border-gray-700/50">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="p-2.5 bg-emerald-500/10 dark:bg-emerald-500/15 rounded-lg">
                                    <Code className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                                </div>
                                <h4 className="text-lg font-semibold text-gray-900 dark:text-white">
                                    Coding Profiles
                                </h4>
                            </div>
                            <div className="space-y-2.5">
                                {codingProfiles.map((profile, index) => (
                                    <a
                                        key={index}
                                        href={profile.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700/30 rounded-lg border border-gray-100 dark:border-gray-600/30 hover:border-teal-500/30 transition-all group"
                                    >
                                        <div className="flex items-center gap-3">
                                            <span
                                                className="w-2.5 h-2.5 rounded-full shrink-0"
                                                style={{ backgroundColor: profile.color }}
                                            />
                                            <div>
                                                <span className="font-medium text-sm text-gray-900 dark:text-white">
                                                    {profile.platform}
                                                </span>
                                                <span className="text-xs text-gray-400 dark:text-gray-500 ml-2">
                                                    @{profile.username}
                                                </span>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">
                                                {profile.stats}
                                            </span>
                                            <ExternalLink
                                                size={13}
                                                className="text-gray-400 group-hover:text-teal-500 transition-colors"
                                            />
                                        </div>
                                    </a>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                </div>
            </motion.div>
        </section>
    );
};

export default About;
