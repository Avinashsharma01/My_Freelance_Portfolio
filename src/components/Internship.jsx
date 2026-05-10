/* eslint-disable no-unused-vars */
import React, { useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef } from "react";
import {
  Briefcase,
  Calendar,
  MapPin,
  ExternalLink,
  Award,
  Building2,
  Clock,
  ChevronDown,
  ChevronUp,
  FileCheck,
  X,
} from "lucide-react";

const Internship = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [expandedId, setExpandedId] = useState(null);
  const [selectedCertificate, setSelectedCertificate] = useState(null);

  // Professional experience data (internship + remote role)
  const internships = [
    {
      id: 1,
      company: "EpiCircle",
      role: "Remote Full Stack Developer (React Native)",
      duration: "Present",
      period: "October 2025 - Present",
      location: "Remote",
      type: "Full-time",
      description:
        "Contributing to a scrap-tech product ecosystem by building scalable cross-platform features, real-time workflows, and modular production systems.",
      responsibilities: [
        "Developed a scrap collection module in React Native with real-time pickup scheduling and tracking",
        "Refactored 25+ reusable components to improve production issue resolution speed and UI consistency",
        "Built a guided pickup booking flow (city, address, slot, confirmation) and improved step-by-step conversion",
        "Implemented and shipped end-to-end Scrap Tree and dynamic Price List management across Customer, Partner, and Admin apps",
      ],
      technologies: [
        "React Native",
        "React.js",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Socket.IO",
        "Git",
      ],
      certificate: {
        name: "Offer of Employment (Remote Role)",
        link: "",
        verified: true,
      },
      color: "from-teal-500 to-orange-500",
    },
    {
      id: 2,
      company: "Ideovent Technologies",
      role: "Full Stack Developer Intern",
      duration: "3 Months",
      period: "June 2025 - September 2025",
      location: "Remote",
      type: "Full-time",
      description:
        "Completed a software development internship focused on building full-stack applications and improving product quality across frontend and backend systems.",
      responsibilities: [
        "Led a 4-member intern team to deliver two full-stack web applications within a 3-month deadline",
        "Designed secure REST APIs with JWT-based authentication, stateless session handling, and role-based UI rendering",
        "Built responsive frontend interfaces using React.js and Tailwind CSS",
        "Conducted 25+ code reviews and collaborated on production-ready improvements",
      ],
      technologies: [
        "React.js",
        "Tailwind CSS",
        "Node.js",
        "Express.js",
        "MongoDB",
        "JWT",
        "Git",
      ],
      certificate: {
        name: "Internship Completion Certificate (Verified)",
        link: "https://drive.google.com/file/d/1JnTsWxopbfq8R2PXNZ_IeM1Sub2o6RNP/view?usp=sharing",
        verified: true,
      },
      color: "from-teal-500 to-orange-500",
    },
    // Add more internships as needed
    // {
    //     id: 2,
    //     company: "Another Company",
    //     role: "Frontend Developer Intern",
    //     ...
    // },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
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

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section
      id="internship"
      className="py-12 md:py-20 px-4 md:px-6 bg-gradient-to-br from-teal-50 via-orange-50 to-pink-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900"
    >
      <motion.div
        ref={ref}
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="container mx-auto max-w-6xl"
      >
        {/* Section Header */}
        <motion.div
          variants={itemVariants}
          className="text-center mb-12 md:mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : { scale: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-teal-500/10 to-orange-500/10 dark:from-teal-500/20 dark:to-orange-500/20 rounded-full mb-4"
          >
            <Briefcase className="w-5 h-5 text-teal-600 dark:text-teal-400" />
            <span className="text-sm font-medium text-teal-600 dark:text-teal-400">
              Professional Experience
            </span>
          </motion.div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-3 md:mb-4">
            My{" "}
            <span className="bg-gradient-to-r from-teal-500 to-orange-500 bg-clip-text text-transparent">
              Professional
            </span>{" "}
            Experience
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Internship and remote work experience that shaped my development
            journey
          </p>
        </motion.div>

        {/* Internship Cards */}
        <div className="space-y-8">
          {internships.map((internship, index) => (
            <motion.div
              key={internship.id}
              variants={itemVariants}
              className="relative"
            >
              {/* Timeline Connector */}
              {index < internships.length - 1 && (
                <div className="absolute left-8 top-full w-0.5 h-8 bg-gradient-to-b from-teal-500 to-orange-500 hidden md:block" />
              )}

              <motion.div
                whileHover={{ scale: 1.01 }}
                className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden border border-gray-100 dark:border-gray-700 hover:shadow-2xl transition-all duration-300"
              >
                {/* Gradient Top Border */}
                <div className={`h-1.5 bg-gradient-to-r ${internship.color}`} />

                <div className="p-6 md:p-8">
                  {/* Header */}
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
                    <div className="flex items-start gap-4">
                      {/* Company Icon */}
                      <div
                        className={`p-3 rounded-xl bg-gradient-to-r ${internship.color} shrink-0`}
                      >
                        <Building2 className="w-6 h-6 text-white" />
                      </div>

                      <div>
                        <h3 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">
                          {internship.role}
                        </h3>
                        <p className="text-lg text-teal-600 dark:text-teal-400 font-medium">
                          {internship.company}
                        </p>
                      </div>
                    </div>

                    {/* Badges */}
                    <div className="flex flex-wrap gap-2">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-teal-100 dark:bg-teal-900/30 text-teal-700 dark:text-teal-300 rounded-full text-sm font-medium">
                        <Clock className="w-4 h-4" />
                        {internship.duration}
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 rounded-full text-sm font-medium">
                        {internship.type}
                      </span>
                    </div>
                  </div>

                  {/* Meta Info */}
                  <div className="flex flex-wrap gap-4 mb-6 text-gray-600 dark:text-gray-400">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span>{internship.period}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      <span>{internship.location}</span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                    {internship.description}
                  </p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {internship.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg text-sm font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Expand/Collapse Button */}
                  <button
                    onClick={() => toggleExpand(internship.id)}
                    className="flex items-center gap-2 text-teal-600 dark:text-teal-400 hover:text-teal-700 dark:hover:text-teal-300 font-medium transition-colors"
                  >
                    {expandedId === internship.id ? (
                      <>
                        <span>Show Less</span>
                        <ChevronUp className="w-4 h-4" />
                      </>
                    ) : (
                      <>
                        <span>View Details & Certificate</span>
                        <ChevronDown className="w-4 h-4" />
                      </>
                    )}
                  </button>

                  {/* Expandable Content */}
                  <AnimatePresence>
                    {expandedId === internship.id && (
                      <motion.div
                        initial={{
                          height: 0,
                          opacity: 0,
                        }}
                        animate={{
                          height: "auto",
                          opacity: 1,
                        }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="pt-6 border-t border-gray-200 dark:border-gray-700 mt-6">
                          {/* Responsibilities */}
                          <div className="mb-6">
                            <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                              Key Responsibilities:
                            </h4>
                            <ul className="space-y-3">
                              {internship.responsibilities.map((resp, idx) => (
                                <motion.li
                                  key={idx}
                                  initial={{
                                    x: -20,
                                    opacity: 0,
                                  }}
                                  animate={{
                                    x: 0,
                                    opacity: 1,
                                  }}
                                  transition={{
                                    delay: idx * 0.1,
                                  }}
                                  className="flex items-start gap-3 text-gray-700 dark:text-gray-300"
                                >
                                  <div className="w-2 h-2 bg-gradient-to-r from-teal-500 to-orange-500 rounded-full mt-2 shrink-0" />
                                  <span>{resp}</span>
                                </motion.li>
                              ))}
                            </ul>
                          </div>

                          {/* Certificate Section */}
                          {internship.certificate && (
                            <div className="bg-gradient-to-r from-teal-50 to-orange-50 dark:from-teal-900/20 dark:to-orange-900/20 rounded-xl p-6">
                              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                                <div className="flex items-center gap-3">
                                  <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg">
                                    <Award className="w-6 h-6 text-green-600 dark:text-green-400" />
                                  </div>
                                  <div>
                                    <h5 className="font-semibold text-gray-900 dark:text-white">
                                      {internship.certificate.name}
                                    </h5>
                                    {internship.certificate.verified && (
                                      <span className="inline-flex items-center gap-1 text-sm text-green-600 dark:text-green-400">
                                        <FileCheck className="w-4 h-4" />
                                        Verified
                                      </span>
                                    )}
                                  </div>
                                </div>

                                <div className="flex gap-3">
                                  <motion.button
                                    whileHover={{
                                      scale: 1.05,
                                    }}
                                    whileTap={{
                                      scale: 0.95,
                                    }}
                                    onClick={() =>
                                      setSelectedCertificate(
                                        internship.certificate,
                                      )
                                    }
                                    className="inline-flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg shadow-md hover:shadow-lg transition-all font-medium"
                                  >
                                    Preview
                                  </motion.button>

                                  <motion.a
                                    whileHover={{
                                      scale: 1.05,
                                    }}
                                    whileTap={{
                                      scale: 0.95,
                                    }}
                                    href={internship.certificate.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-teal-500 to-orange-500 text-white rounded-lg shadow-md hover:shadow-lg transition-all font-medium"
                                  >
                                    <ExternalLink className="w-4 h-4" />
                                    View Certificate
                                  </motion.a>
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Empty State - If no internships yet */}
        {internships.length === 0 && (
          <motion.div variants={itemVariants} className="text-center py-16">
            <Briefcase className="w-16 h-16 mx-auto text-gray-400 dark:text-gray-600 mb-4" />
            <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-300 mb-2">
              No Internships Yet
            </h3>
            <p className="text-gray-500 dark:text-gray-400">
              Currently seeking internship opportunities
            </p>
          </motion.div>
        )}
      </motion.div>

      {/* Certificate Preview Modal */}
      <AnimatePresence>
        {selectedCertificate && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedCertificate(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-4xl w-full bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  {selectedCertificate.name}
                </h3>
                <button
                  onClick={() => setSelectedCertificate(null)}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5 text-gray-500 dark:text-gray-400" />
                </button>
              </div>

              {/* Certificate Image */}
              <div className="p-4 max-h-[70vh] overflow-auto">
                <img
                  src={selectedCertificate.link}
                  alt={selectedCertificate.name}
                  className="w-full h-auto rounded-lg"
                />
              </div>

              {/* Modal Footer */}
              <div className="flex justify-end gap-3 p-4 border-t border-gray-200 dark:border-gray-700">
                <button
                  onClick={() => setSelectedCertificate(null)}
                  className="px-4 py-2 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                >
                  Close
                </button>
                <a
                  href={selectedCertificate.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-teal-500 to-orange-500 text-white rounded-lg hover:opacity-90 transition-opacity"
                >
                  <ExternalLink className="w-4 h-4" />
                  Open in New Tab
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Internship;
