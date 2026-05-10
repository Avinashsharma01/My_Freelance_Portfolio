/* eslint-disable no-unused-vars */
import React, { useState, useEffect, useRef } from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";
import {
  Github,
  Linkedin,
  Mail,
  Download,
  ChevronDown,
  ChevronRight,
  ArrowRight,
} from "lucide-react";

const Hero = () => {
  const roles = [
    "Full-Stack Developer",
    "MERN Stack Specialist",
    "React Developer",
    "Freelance Web Developer",
    "Backend Engineer",
  ];
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  // Slider state
  const [sliderCompleted, setSliderCompleted] = useState(false);
  const sliderRef = useRef(null);
  const dragX = useMotionValue(0);
  const [sliderWidth, setSliderWidth] = useState(0);

  useEffect(() => {
    if (sliderRef.current) {
      setSliderWidth(sliderRef.current.offsetWidth - 60);
    }
  }, []);

  useEffect(() => {
    const currentRole = roles[currentRoleIndex];
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          if (displayText.length < currentRole.length) {
            setDisplayText(currentRole.slice(0, displayText.length + 1));
          } else {
            setTimeout(() => setIsDeleting(true), 2000);
          }
        } else {
          if (displayText.length > 0) {
            setDisplayText(displayText.slice(0, -1));
          } else {
            setIsDeleting(false);
            setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
          }
        }
      },
      isDeleting ? 50 : 100,
    );
    return () => clearTimeout(timeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [displayText, isDeleting, currentRoleIndex]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.2,
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.7,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  };

  const handleDragEnd = (event, info) => {
    const threshold = sliderWidth * 0.8;
    if (info.point.x > threshold) {
      setSliderCompleted(true);
      const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
      if (isMobile) {
        window.location.href =
          "mailto:avinashsharma31384@gmail.com?subject=Project%20Inquiry&body=Hi Avinash, I'd like to discuss a project with you.";
      } else {
        const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=avinashsharma31384@gmail.com&su=Project%20Inquiry&body=Hi Avinash, I'd like to discuss a project with you.`;
        window.open(gmailUrl, "_blank");
      }
    } else {
      dragX.set(0);
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-20 px-6 overflow-hidden"
    >
      {/* Ambient gradient orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-teal-500/10 dark:bg-teal-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-orange-500/10 dark:bg-orange-500/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-teal-500/5 to-orange-500/5 rounded-full blur-3xl" />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="container mx-auto text-center max-w-4xl relative z-10"
      >
        {/* Profile image with rings */}
        <motion.div
          variants={itemVariants}
          className="mb-10 relative flex flex-col items-center"
        >
          <div className="relative">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-3 rounded-full border border-dashed border-teal-500/25"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-5 rounded-full border border-dashed border-orange-500/15"
            />
            <div className="w-28 h-28 bg-gradient-to-br from-teal-500 to-orange-500 rounded-full p-[3px] relative z-10 shadow-lg shadow-teal-500/20">
              <img
                className="w-full h-full rounded-full object-cover"
                src="https://res.cloudinary.com/drucek3tt/image/upload/v1768495213/IMG_20260101_161505_dlaf72.png"
                alt="Avinash Sharma — Full-Stack Developer"
                loading="eager"
                width="112"
                height="112"
              />
            </div>
          </div>
          {/* Availability badge */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 1.2, type: "spring", stiffness: 200 }}
            className="mt-4 bg-emerald-500/10 dark:bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 text-xs font-semibold px-4 py-1.5 rounded-full flex items-center gap-2 border border-emerald-500/20"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            Available for Freelance
          </motion.div>
        </motion.div>

        {/* Headline */}
        <motion.h1
          variants={itemVariants}
          className="text-4xl sm:text-5xl md:text-7xl font-extrabold text-gray-900 dark:text-white mb-4 tracking-tight"
        >
          Avinash{" "}
          <span className="bg-gradient-to-r from-teal-500 to-orange-500 bg-clip-text text-transparent">
            Sharma
          </span>
        </motion.h1>

        {/* Typewriter role */}
        <motion.div
          variants={itemVariants}
          className="mb-6"
        >
          <p className="text-lg md:text-xl h-8 flex items-center justify-center">
            <span className="bg-gradient-to-r from-teal-500 to-orange-500 bg-clip-text text-transparent font-semibold">
              {displayText}
            </span>
            <motion.span
              animate={{ opacity: [1, 0] }}
              transition={{
                duration: 0.5,
                repeat: Infinity,
                repeatType: "reverse",
              }}
              className="ml-0.5 inline-block w-0.5 h-5 bg-teal-500"
            />
          </p>
        </motion.div>

        {/* Value proposition */}
        <motion.p
          variants={itemVariants}
          className="text-base md:text-lg text-gray-600 dark:text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed"
        >
          I build{" "}
          <span className="text-gray-900 dark:text-white font-medium">high-performance web applications</span>{" "}
          for startups and businesses using the{" "}
          <span className="text-teal-600 dark:text-teal-400 font-medium">MERN stack</span>.
          From concept to deployment — clean code, scalable architecture, real results.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10"
        >
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="group flex items-center gap-2 bg-gradient-to-r from-teal-500 to-orange-500 text-white px-7 py-3.5 rounded-full font-semibold shadow-lg shadow-teal-500/20 hover:shadow-xl hover:shadow-teal-500/30 transition-all"
          >
            Let's Work Together
            <ArrowRight size={18} className="group-hover:translate-x-0.5 transition-transform" />
          </motion.a>

          <motion.a
            href="https://res.cloudinary.com/drucek3tt/image/upload/v1756227160/Avinash_Sharma_Resume_jdv9zy.pdf"
            target="_blank"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="flex items-center gap-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 px-7 py-3.5 rounded-full font-semibold hover:border-teal-500/50 hover:text-teal-600 dark:hover:text-teal-400 transition-all cursor-pointer"
          >
            <Download size={18} />
            Resume
          </motion.a>
        </motion.div>

        {/* Social links */}
        <motion.div
          variants={itemVariants}
          className="flex items-center justify-center gap-4 mb-12"
        >
          {[
            { href: "https://github.com/Avinashsharma01", icon: Github, label: "GitHub" },
            { href: "https://www.linkedin.com/in/avinash-sharma-1a4251244/", icon: Linkedin, label: "LinkedIn" },
            { href: "mailto:avinashsharma31384@gmail.com", icon: Mail, label: "Email" },
          ].map((social) => (
            <motion.a
              key={social.label}
              href={social.href}
              target={social.href.startsWith("mailto") ? undefined : "_blank"}
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="p-3 bg-gray-100 dark:bg-gray-800/80 rounded-xl text-gray-600 dark:text-gray-400 hover:text-teal-600 dark:hover:text-teal-400 hover:bg-gray-200 dark:hover:bg-gray-700 transition-all border border-transparent hover:border-gray-200 dark:hover:border-gray-600"
              aria-label={social.label}
            >
              <social.icon size={20} />
            </motion.a>
          ))}
        </motion.div>

        {/* Hire Me Slider */}
        <motion.div variants={itemVariants} className="max-w-sm mx-auto mb-8">
          <div
            ref={sliderRef}
            className="relative w-full h-14 bg-gray-100 dark:bg-gray-800/80 rounded-full overflow-hidden border border-gray-200 dark:border-gray-700"
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-teal-500 to-orange-500 rounded-full opacity-90"
              style={{
                scaleX: useTransform(dragX, [0, sliderWidth], [0, 1]),
                transformOrigin: "left",
              }}
            />
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <span className="text-sm font-semibold text-gray-500 dark:text-gray-400 tracking-wider uppercase">
                Slide to hire me
              </span>
            </div>
            <motion.div
              drag="x"
              dragConstraints={{ left: 0, right: sliderWidth }}
              dragElastic={0.1}
              dragMomentum={false}
              onDragEnd={handleDragEnd}
              style={{ x: dragX }}
              className="absolute top-1.5 left-1.5 w-11 h-11 bg-white dark:bg-gray-900 rounded-full shadow-md cursor-grab active:cursor-grabbing flex items-center justify-center z-10 border border-gray-200 dark:border-gray-600"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <ChevronRight
                className="text-teal-500"
                size={20}
              />
            </motion.div>
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.5, duration: 0.5 }}
          className="hidden md:flex flex-col items-center gap-1 text-gray-400 dark:text-gray-500"
        >
          <span className="text-xs font-medium tracking-wider uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronDown size={18} />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
