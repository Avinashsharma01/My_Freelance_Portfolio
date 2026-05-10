/* eslint-disable no-unused-vars */
import React from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Code, Database, Server, Wrench } from "lucide-react";

// icons
import jsIcon from "../assets/svg/javascript-svgrepo-com.svg";
import typescriptIcon from "../assets/svg/typescript-svgrepo-com.svg";
import javaIcon from "../assets/svg/java-svgrepo-com.svg";
import pythonIcon from "../assets/svg/python-svgrepo-com.svg";
import htmlIcon from "../assets/svg/html-svgrepo-com.svg";
import cssIcon from "../assets/svg/css3-svgrepo-com.svg";
import reactIcon from "../assets/svg/react-svgrepo-com.svg";
import reduxIcon from "../assets/svg/redux-logo-svgrepo-com.svg";
import angularIcon from "../assets/svg/angular-svgrepo-com.svg";
import nextjsIcon from "../assets/svg/nextjs-svgrepo-com.svg";
import nodejsIcon from "../assets/svg/node-svgrepo-com.svg";
import expressIcon from "../assets/svg/express-svgrepo-com.svg";
import mongodbIcon from "../assets/svg/mongo-svgrepo-com.svg";
import tailwindCssIcon from "../assets/svg/tailwind-svgrepo-com.svg";
import bootstrapIcon from "../assets/svg/bootstrap-svgrepo-com.svg";
import sqlIcon from "../assets/svg/sql-svgrepo-com (1).svg";
import jwtIcon from "../assets/svg/jsonwebtokens-svgrepo-com.svg";
import graphqlIcon from "../assets/svg/graphql-svgrepo-com.svg";
import mongooseIcon from "../assets/svg/icons8-mongoose.svg";
import gitIcon from "../assets/svg/git-svgrepo-com.svg";
import dockerIcon from "../assets/svg/docker-svgrepo-com.svg";
import vscodeIcon from "../assets/svg/vs-code-svgrepo-com.svg";
import intellijIcon from "../assets/svg/intellij-idea-svgrepo-com.svg";
import Awsicon from "../assets/svg/aws-svgrepo-com.svg";
import socketioIcon from "../assets/svg/socket-dot-io-svgrepo-com.svg";
import thunderclientIcon from "../assets/svg/thunder-sign-circle-svgrepo-com.svg";
import firebaseIcon from "../assets/svg/firebase-svgrepo-com.svg";
import postmanIcon from "../assets/svg/postman-icon-svgrepo-com.svg";
import CIcon from "../assets/svg/icons8-c-programming.svg";
import CppIcon from "../assets/svg/icons8-c++.svg";

const Skills = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-50px" });

    const skillCategories = [
        {
            title: "Languages",
            icon: Code,
            color: "from-teal-500 to-cyan-400",
            skills: [
                { name: "JavaScript", link: "https://developer.mozilla.org/en-US/docs/Web/JavaScript", icon: jsIcon },
                { name: "TypeScript", link: "https://www.typescriptlang.org/", icon: typescriptIcon },
                { name: "Java", link: "https://www.oracle.com/java/", icon: javaIcon },
                { name: "Python", link: "https://www.python.org/", icon: pythonIcon },
                { name: "C", link: "https://en.wikipedia.org/wiki/C_(programming_language)", icon: CIcon },
                { name: "C++", link: "https://isocpp.org/", icon: CppIcon },
            ],
        },
        {
            title: "Frontend",
            icon: Code,
            color: "from-orange-500 to-amber-400",
            skills: [
                { name: "React.js", link: "https://react.dev/", icon: reactIcon },
                { name: "Next.js", link: "https://nextjs.org/", icon: nextjsIcon },
                { name: "Redux", link: "https://redux.js.org/", icon: reduxIcon },
                { name: "Angular", link: "https://angular.io/", icon: angularIcon },
                { name: "Tailwind CSS", link: "https://tailwindcss.com/", icon: tailwindCssIcon },
                { name: "HTML5", link: "https://developer.mozilla.org/en-US/docs/Web/HTML", icon: htmlIcon },
                { name: "CSS3", link: "https://developer.mozilla.org/en-US/docs/Web/CSS", icon: cssIcon },
                { name: "Bootstrap", link: "https://getbootstrap.com/", icon: bootstrapIcon },
            ],
        },
        {
            title: "Backend & Database",
            icon: Database,
            color: "from-emerald-500 to-green-400",
            skills: [
                { name: "Node.js", link: "https://nodejs.org/en", icon: nodejsIcon },
                { name: "Express.js", link: "https://expressjs.com/", icon: expressIcon },
                { name: "MongoDB", link: "https://www.mongodb.com/", icon: mongodbIcon },
                { name: "Mongoose", link: "https://mongoosejs.com/", icon: mongooseIcon },
                { name: "SQL", link: "https://www.w3schools.com/sql/", icon: sqlIcon },
                { name: "JWT", link: "https://jwt.io/", icon: jwtIcon },
                { name: "GraphQL", link: "https://graphql.org/", icon: graphqlIcon },
            ],
        },
        {
            title: "Tools & DevOps",
            icon: Wrench,
            color: "from-violet-500 to-purple-400",
            skills: [
                { name: "Git", link: "https://git-scm.com/", icon: gitIcon },
                { name: "Docker", link: "https://www.docker.com/", icon: dockerIcon },
                { name: "AWS", link: "https://aws.amazon.com/", icon: Awsicon },
                { name: "Firebase", link: "https://firebase.google.com/", icon: firebaseIcon },
                { name: "Socket.IO", link: "https://socket.io/", icon: socketioIcon },
                { name: "Postman", link: "https://www.postman.com/", icon: postmanIcon },
                { name: "VS Code", link: "https://code.visualstudio.com/", icon: vscodeIcon },
            ],
        },
    ];

    const coreSkills = [
        { name: "DSA", link: "https://www.geeksforgeeks.org/data-structures/" },
        { name: "OOPs", link: "https://www.geeksforgeeks.org/object-oriented-programming-oops-concept-in-java/" },
        { name: "System Design", link: "https://www.geeksforgeeks.org/system-design-tutorial/" },
        { name: "DBMS", link: "https://www.geeksforgeeks.org/dbms/" },
        { name: "OS", link: "https://www.geeksforgeeks.org/operating-systems/" },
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

    return (
        <section id="skills" className="py-20 md:py-28 px-4 md:px-6 bg-gray-50/50 dark:bg-gray-900/50">
            <motion.div
                ref={ref}
                variants={containerVariants}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                className="container mx-auto max-w-6xl"
            >
                <motion.div variants={itemVariants} className="text-center mb-16">
                    <span className="section-subtitle text-teal-600 dark:text-teal-400 mb-3 block">
                        Tech Stack
                    </span>
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
                        Technologies I{" "}
                        <span className="bg-gradient-to-r from-teal-500 to-orange-500 bg-clip-text text-transparent">
                            Work With
                        </span>
                    </h2>
                    <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                        Tools and frameworks I use to build production-ready applications
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-6 mb-10">
                    {skillCategories.map((category) => (
                        <motion.div
                            key={category.title}
                            variants={itemVariants}
                            className="bg-white dark:bg-gray-800/60 rounded-2xl p-6 md:p-7 border border-gray-100 dark:border-gray-700/50 hover:border-teal-500/20 transition-all duration-300"
                        >
                            <div className="flex items-center gap-3 mb-5">
                                <div className={`p-2.5 rounded-lg bg-gradient-to-br ${category.color}`}>
                                    <category.icon className="w-5 h-5 text-white" />
                                </div>
                                <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                                    {category.title}
                                </h3>
                            </div>

                            <div className="flex flex-wrap gap-2.5">
                                {category.skills.map((skill) => (
                                    <a
                                        key={skill.name}
                                        href={skill.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-2 px-3.5 py-2 bg-gray-50 dark:bg-gray-700/40 text-gray-700 dark:text-gray-300 rounded-lg text-sm font-medium hover:bg-teal-50 dark:hover:bg-teal-900/20 hover:text-teal-700 dark:hover:text-teal-300 transition-all border border-transparent hover:border-teal-200 dark:hover:border-teal-700/50"
                                        title={`Learn more about ${skill.name}`}
                                    >
                                        {skill.icon && (
                                            <img
                                                src={skill.icon}
                                                alt=""
                                                className="w-4.5 h-4.5"
                                                loading="lazy"
                                                width="18"
                                                height="18"
                                            />
                                        )}
                                        {skill.name}
                                    </a>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Core CS Skills */}
                <motion.div
                    variants={itemVariants}
                    className="bg-gradient-to-r from-teal-500 to-orange-500 rounded-2xl p-6 md:p-8 text-white"
                >
                    <div className="text-center mb-6">
                        <h3 className="text-xl font-bold mb-1">Core Computer Science</h3>
                        <p className="text-white/70 text-sm">
                            Fundamental concepts that power my engineering decisions
                        </p>
                    </div>
                    <div className="flex flex-wrap justify-center gap-3">
                        {coreSkills.map((skill) => (
                            <a
                                key={skill.name}
                                href={skill.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-5 py-2.5 bg-white/15 backdrop-blur-sm rounded-full font-medium text-sm hover:bg-white/25 transition-all border border-white/10 hover:border-white/25"
                            >
                                {skill.name}
                            </a>
                        ))}
                    </div>
                </motion.div>
            </motion.div>
        </section>
    );
};

export default Skills;
