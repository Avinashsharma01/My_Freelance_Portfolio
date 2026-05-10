/* eslint-disable no-unused-vars */
import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { PlayCircle, ExternalLink } from "lucide-react";

const Work = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const getYouTubeEmbedUrl = (input) => {
    if (!input) return "";

    // Accept full YouTube URLs, youtu.be links, or plain video IDs.
    if (!input.includes("http") && !input.includes("/")) {
      return `https://www.youtube.com/embed/${input}`;
    }

    try {
      const url = new URL(input);

      if (url.hostname.includes("youtu.be")) {
        const id = url.pathname.replace("/", "").trim();
        return id ? `https://www.youtube.com/embed/${id}` : "";
      }

      if (url.hostname.includes("youtube.com")) {
        if (url.pathname.includes("/watch")) {
          const id = url.searchParams.get("v");
          return id ? `https://www.youtube.com/embed/${id}` : "";
        }

        if (url.pathname.includes("/embed/")) {
          return input;
        }

        if (url.pathname.includes("/shorts/")) {
          const id = url.pathname.split("/shorts/")[1]?.split("/")[0];
          return id ? `https://www.youtube.com/embed/${id}` : "";
        }
      }
    } catch {
      return "";
    }

    return "";
  };

  const getYouTubeWatchUrl = (input) => {
    const embed = getYouTubeEmbedUrl(input);
    if (!embed) return "";
    const id = embed.split("/embed/")[1]?.split("?")[0];
    return id ? `https://www.youtube.com/watch?v=${id}` : "";
  };

  const workVideos = [
    {
      title: "Full-Stack SQL Editor Walkthrough with AI Assistance",
      description:
        "A walkthrough of the SQL editor with AI-powered assistance.",
      youtube: "https://youtu.be/r-OORVxijqQ?si=6-F3zu9XxrZk-hxw",
      tags: ["MERN", "Architecture", "Demo", "Ollama", "Gemini", "Mitral"],
    },
    {
      title: "Pipeline Builder with Node Abstraction & Backend Integration",
      description:
        "An end-to-end implementation of a dynamic pipeline builder. This feature demonstrates reusable node abstraction, responsive UI styling, enhanced text node logic with variable handles, and full backend integration to validate pipelines as DAGs and compute node/edge metrics.",
      youtube: "https://youtu.be/bY_aMij8QqE?si=c6-NYjhpqZJZvCTa",
      tags: [
        "React",
        "FastAPI",
        "Node Abstraction",
        "DAG Validation",
        "Frontend Architecture",
      ],
    },
    {
      title: "Performance Optimization Case",
      description:
        "Before and after performance improvements with measurable impact.",
      youtube: "PASTE_YOUR_YOUTUBE_URL_OR_ID_HERE",
      tags: ["Optimization", "Debugging", "Scaling"],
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
    hidden: { y: 40, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.7,
        ease: "easeOut",
      },
    },
  };

  return (
    <section id="work" className="py-20 px-6 bg-gray-50 dark:bg-gray-900">
      <motion.div
        ref={ref}
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="container mx-auto max-w-7xl"
      >
        <motion.div variants={itemVariants} className="text-center mb-14">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            My{" "}
            <span className="bg-gradient-to-r from-teal-500 to-orange-500 bg-clip-text text-transparent">
              Work
            </span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Video-based showcase of real work, implementation flow, and delivery
            quality.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {workVideos.map((video) => {
            const embedUrl = getYouTubeEmbedUrl(video.youtube);
            const watchUrl = getYouTubeWatchUrl(video.youtube);

            return (
              <motion.article
                key={video.title}
                variants={itemVariants}
                whileHover={{ y: -6 }}
                className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-2xl overflow-hidden shadow-xl border border-gray-200/70 dark:border-gray-700/60"
              >
                <div className="relative aspect-video bg-gray-200 dark:bg-gray-700">
                  {embedUrl ? (
                    <iframe
                      src={embedUrl}
                      title={video.title}
                      className="w-full h-full"
                      loading="lazy"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      referrerPolicy="strict-origin-when-cross-origin"
                      allowFullScreen
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-center px-6">
                      <p className="text-sm md:text-base text-gray-700 dark:text-gray-200">
                        Add your YouTube URL or video ID in this card to display
                        the video.
                      </p>
                    </div>
                  )}

                  <div className="absolute top-3 left-3 inline-flex items-center gap-2 rounded-full bg-black/45 text-white px-3 py-1 text-xs font-medium backdrop-blur-sm">
                    <PlayCircle size={14} />
                    YouTube Video
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                    {video.title}
                  </h3>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                    {video.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {video.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full text-xs font-medium bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {watchUrl && (
                    <a
                      href={watchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-medium text-teal-600 dark:text-teal-400 hover:text-orange-500 dark:hover:text-orange-400 transition-colors"
                    >
                      <ExternalLink size={16} />
                      Watch on YouTube
                    </a>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* <motion.div variants={itemVariants} className="mt-12">
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 md:p-8 border border-gray-200 dark:border-gray-700 shadow-lg">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-xl bg-gradient-to-r from-teal-500 to-orange-500 text-white">
                <FolderOpen size={22} />
              </div>
              <div>
                <h4 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  Upload Guide
                </h4>
                <p className="text-gray-600 dark:text-gray-400">
                  Put your recorded videos in public/videos and update the src paths in this section.
                  Example: /videos/work-1.mp4
                </p>
              </div>
            </div>
          </div>
        </motion.div> */}
      </motion.div>
    </section>
  );
};

export default Work;
