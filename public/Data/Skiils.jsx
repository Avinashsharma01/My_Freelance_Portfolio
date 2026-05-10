/* eslint-disable no-unused-vars */
import React from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
    Code,
    Database,
    Server,
    Wrench,
    FileText,
    Layers,
    Globe,
    Palette,
    Layout,
    Zap,
    Package,
    Leaf,
    Cloud,
    GitBranch,
    Terminal,
    Settings,
    Monitor,
    Smartphone,
    MessageSquare,
    Shield,
    Search,
    BookOpen,
    Brain,
    HardDrive,
    Workflow,
    Cpu,
} from "lucide-react";
import DigitalClock from "./DigitalClock";

const Skills = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });

    // Icon mapping for skills
    const skillIcons = {
        JavaScript: FileText,
        TypeScript: FileText,
        Java: Code,
        Python: Code,
        C: Terminal,
        "C++": Terminal,
        HTML5: Globe,
        CSS3: Palette,
        "Tailwind CSS": Layout,
        Bootstrap: Layout,
        "React.js": Zap,
        Redux: Package,
        Angular: Zap,
        "Next.js": Leaf,
        "Node.js": Server,
        "Express.js": Server,
        MongoDB: Database,
        Mongoose: Database,
        SQL: Database,
        JWT: Shield,
        GraphQL: Search,
        Git: GitBranch,
        Firebase: Cloud,
        "Socket.IO": MessageSquare,
        Docker: Package,
        "VS Code": Monitor,
        "IntelliJ IDEA": Monitor,
        Postman: Settings,
        "Thunder Client": Zap,
        AWS: Cloud,
        DSA: Brain,
        OOPs: BookOpen,
        OS: HardDrive,
        DBMS: Database,
        SDLC: Workflow,
    };

    const skillCategories = [
        {
            title: "Programming Languages",
            icon: Code,
            skills: [
                {
                    name: "JavaScript",
                    link: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
                },
                { name: "TypeScript", link: "https://www.typescriptlang.org/" },
                { name: "Java", link: "https://www.oracle.com/java/" },
                { name: "Python", link: "https://www.python.org/" },
                {
                    name: "C",
                    link: "https://en.wikipedia.org/wiki/C_(programming_language)",
                },
                { name: "C++", link: "https://isocpp.org/" },
            ],
            color: "from-blue-500 to-cyan-500",
        },
        {
            title: "Frontend Technologies",
            icon: Code,
            skills: [
                {
                    name: "HTML5",
                    link: "https://developer.mozilla.org/en-US/docs/Web/HTML",
                },
                {
                    name: "CSS3",
                    link: "https://developer.mozilla.org/en-US/docs/Web/CSS",
                },
                { name: "Tailwind CSS", link: "https://tailwindcss.com/" },
                { name: "Bootstrap", link: "https://getbootstrap.com/" },
                { name: "React.js", link: "https://react.dev/" },
                { name: "Redux", link: "https://redux.js.org/" },
                { name: "Angular", link: "https://angular.io/" },
                { name: "Next.js", link: "https://nextjs.org/" },
            ],
            color: "from-purple-500 to-pink-500",
        },
        {
            title: "Backend & Database",
            icon: Database,
            skills: [
                { name: "Node.js", link: "https://nodejs.org/en" },
                { name: "Express.js", link: "https://expressjs.com/" },
                { name: "MongoDB", link: "https://www.mongodb.com/" },
                { name: "Mongoose", link: "https://mongoosejs.com/" },
                { name: "SQL", link: "https://www.w3schools.com/sql/" },
                { name: "JWT", link: "https://jwt.io/" },
                { name: "GraphQL", link: "https://graphql.org/" },
            ],
            color: "from-green-500 to-emerald-500",
        },
        {
            title: "Tools & Environments",
            icon: Wrench,
            skills: [
                { name: "Git", link: "https://git-scm.com/" },
                { name: "Firebase", link: "https://firebase.google.com/" },
                { name: "Socket.IO", link: "https://socket.io/" },
                { name: "Docker", link: "https://www.docker.com/" },
                { name: "VS Code", link: "https://code.visualstudio.com/" },
                {
                    name: "IntelliJ IDEA",
                    link: "https://www.jetbrains.com/idea/",
                },
                { name: "Postman", link: "https://www.postman.com/" },
                {
                    name: "Thunder Client",
                    link: "https://www.thunderclient.com/",
                },
                { name: "AWS", link: "https://aws.amazon.com/" },
            ],
            color: "from-orange-500 to-red-500",
        },
    ];

    const coreSkills = [
        { name: "DSA", link: "https://www.geeksforgeeks.org/data-structures/" },
        {
            name: "OOPs",
            link: "https://www.geeksforgeeks.org/object-oriented-programming-oops-concept-in-java/",
        },
        {
            name: "OS",
            link: "https://www.geeksforgeeks.org/operating-systems/",
        },
        { name: "DBMS", link: "https://www.geeksforgeeks.org/dbms/" },
        {
            name: "SDLC",
            link: "https://www.geeksforgeeks.org/software-development-life-cycle-sdlc/",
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
        hidden: { y: 50, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                duration: 0.8,
                ease: "easeOut",
            },
        },
    };

    const skillVariants = {
        hidden: { scale: 0, opacity: 0 },
        visible: {
            scale: 1,
            opacity: 1,
            transition: {
                duration: 0.5,
                ease: "easeOut",
            },
        },
    };

    return (
        <section id="skills" className="py-20 px-6">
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
                        Technical{" "}
                        <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                            Skills
                        </span>
                    </h2>
                    <p className="text-xl text-gray-600 dark:text-gray-400 mb-6">
                        Technologies and tools I work with
                    </p>
                    <div className="flex items-center justify-center gap-3">
                        <span className="text-lg text-gray-700 dark:text-gray-300 font-medium">
                            Currently coding at:
                        </span>
                        <DigitalClock size="sm" showIcon={false} />
                    </div>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8 mb-16">
                    {skillCategories.map((category, index) => (
                        <motion.div
                            key={category.title}
                            variants={itemVariants}
                            whileHover={{ scale: 1.02 }}
                            className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all"
                        >
                            <div className="flex items-center gap-4 mb-6">
                                <div
                                    className={`p-3 rounded-lg bg-gradient-to-r ${category.color}`}
                                >
                                    <category.icon className="w-6 h-6 text-white" />
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                                    {category.title}
                                </h3>
                            </div>

                            <div className="flex flex-wrap gap-3">
                                {category.skills.map((skill, skillIndex) => {
                                    const IconComponent =
                                        skillIcons[skill.name] || Code;
                                    return (
                                        <motion.a
                                            key={skill.name}
                                            href={skill.link}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            variants={skillVariants}
                                            initial="hidden"
                                            animate={
                                                isInView ? "visible" : "hidden"
                                            }
                                            transition={{
                                                delay: skillIndex * 0.1,
                                            }}
                                            whileHover={{ scale: 1.1 }}
                                            className="flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-full text-sm font-medium hover:bg-blue-100 dark:hover:bg-blue-800 hover:text-blue-600 dark:hover:text-blue-300 transition-all cursor-pointer border-2 border-transparent hover:border-blue-300 dark:hover:border-blue-500"
                                            title={`Learn more about ${skill.name}`}
                                        >
                                            <IconComponent className="w-4 h-4" />
                                            {skill.name}
                                        </motion.a>
                                    );
                                })}
                            </div>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    variants={itemVariants}
                    className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white"
                >
                    <div className="text-center mb-8">
                        <h3 className="text-2xl font-bold mb-2">Core Skills</h3>
                        <p className="text-blue-100">
                            Fundamental computer science concepts
                        </p>
                    </div>

                    <div className="flex flex-wrap justify-center gap-4">
                        {coreSkills.map((skill, index) => {
                            const IconComponent = skillIcons[skill.name] || Cpu;
                            return (
                                <motion.a
                                    key={skill.name}
                                    href={skill.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    variants={skillVariants}
                                    initial="hidden"
                                    animate={isInView ? "visible" : "hidden"}
                                    transition={{ delay: index * 0.1 }}
                                    whileHover={{ scale: 1.05 }}
                                    className="flex items-center gap-2 px-6 py-3 bg-white/20 backdrop-blur-sm rounded-full font-medium hover:bg-white/30 transition-all cursor-pointer border-2 border-transparent hover:border-white/50"
                                    title={`Learn more about ${skill.name}`}
                                >
                                    <IconComponent className="w-4 h-4" />
                                    {skill.name}
                                </motion.a>
                            );
                        })}
                    </div>
                </motion.div>

                <motion.div
                    variants={itemVariants}
                    className="text-center mt-12"
                >
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                        Always Learning
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                        I'm constantly exploring new technologies and frameworks
                        to stay current with industry trends. My learning
                        journey never stops, and I'm always excited to tackle
                        new challenges.
                    </p>
                </motion.div>
            </motion.div>
        </section>
    );
};

export default Skills;
