/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import axios from "axios";
import {
    TrendingUp,
    Users,
    Award,
    Trophy,
    Calendar,
    ExternalLink,
    GitBranch,
    Star,
} from "lucide-react";

const Achievements = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });
    const [selectedAchievement, setSelectedAchievement] = useState(null);
    const [githubData, setGithubData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [showRepositories, setShowRepositories] = useState(false);
    const [showActiveProjects, setShowActiveProjects] = useState(false);
    const [showFollowers, setShowFollowers] = useState(false);
    const [showTopRepos, setShowTopRepos] = useState(false);

    // GitHub username
    const GITHUB_USERNAME = "Avinashsharma01";

    // Fetch GitHub data
    useEffect(() => {
        const fetchGitHubData = async () => {
            try {
                setLoading(true);
                const [userResponse, reposResponse] = await Promise.all([
                    axios.get(
                        `https://api.github.com/users/${GITHUB_USERNAME}`
                    ),
                    axios.get(
                        `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100`
                    ),
                ]);

                const userData = userResponse.data;
                const reposData = reposResponse.data;

                // Calculate additional stats
                const totalStars = reposData.reduce(
                    (sum, repo) => sum + repo.stargazers_count,
                    0
                );
                const totalForks = reposData.reduce(
                    (sum, repo) => sum + repo.forks_count,
                    0
                );
                const languagesUsed = [
                    ...new Set(
                        reposData.map((repo) => repo.language).filter(Boolean)
                    ),
                ];

                // Get recent activity (repos updated in 2025)
                const currentYear = new Date().getFullYear();
                const recentRepos = reposData.filter(
                    (repo) =>
                        new Date(repo.updated_at).getFullYear() === currentYear
                );

                setGithubData({
                    user: userData,
                    repos: reposData,
                    stats: {
                        totalRepos: userData.public_repos,
                        followers: userData.followers,
                        following: userData.following,
                        totalStars,
                        totalForks,
                        languagesCount: languagesUsed.length,
                        recentActivity: recentRepos.length,
                        languages: languagesUsed,
                    },
                });
                setError(null);
            } catch (err) {
                console.error("Error fetching GitHub data:", err);
                setError("Failed to fetch GitHub data");
            } finally {
                setLoading(false);
            }
        };

        fetchGitHubData();
    }, []);

    // Dynamic achievements based on GitHub data
    const achievements = githubData
        ? [
              {
                  id: 1,
                  category: "Open Source",
                  title: `${githubData.stats.totalRepos} Public Repositories`,
                  description:
                      "Actively maintaining and contributing to open source projects on GitHub",
                  date: "2025",
                  icon: GitBranch,
                  color: "from-green-500 to-blue-500",
                  details: `Built diverse projects across ${
                      githubData.stats.languagesCount
                  } programming languages including ${githubData.stats.languages
                      .slice(0, 3)
                      .join(", ")}. Total ${
                      githubData.stats.totalStars
                  } stars received from the community.`,
              },
              {
                  id: 2,
                  category: "Development",
                  title: `${githubData.stats.recentActivity} Active Projects (2025)`,
                  description:
                      "Consistent coding activity with regular commits and project updates",
                  date: "2025",
                  icon: TrendingUp,
                  color: "from-teal-500 to-cyan-500",
                  details: `Active development across multiple repositories with ${githubData.stats.recentActivity} repositories updated this year, showcasing dedication to continuous learning and building.`,
              },
              {
                  id: 3,
                  category: "Community",
                  title: `${githubData.stats.followers} GitHub Followers`,
                  description:
                      "Building a community of developers and tech enthusiasts",
                  date: "2024-2025",
                  icon: Users,
                  color: "from-yellow-500 to-orange-500",
                  details: `Growing network of ${githubData.stats.followers} followers and following ${githubData.stats.following} developers, contributing to the open source community.`,
              },
              {
                  id: 4,
                  category: "Recognition",
                  title: `${githubData.stats.totalStars} Stars & ${githubData.stats.totalForks} Forks`,
                  description:
                      "Community recognition through project stars and contributions",
                  date: "2024-2025",
                  icon: Star,
                  color: "from-purple-500 to-pink-500",
                  details: `Projects have received ${githubData.stats.totalStars} stars and ${githubData.stats.totalForks} forks from the developer community, showing impact and usefulness.`,
              },
          ]
        : [];

    // Dynamic stats based on GitHub data
    const stats = githubData
        ? [
              {
                  label: "GitHub Repositories",
                  value: githubData.stats.totalRepos.toString(),
                  color: "text-green-600",
              },
              {
                  label: "Total Stars Received",
                  value: githubData.stats.totalStars.toString(),
                  color: "text-teal-600",
              },
              {
                  label: "GitHub Followers",
                  value: githubData.stats.followers.toString(),
                  color: "text-purple-600",
              },
              {
                  label: "Languages Used",
                  value: `${githubData.stats.languagesCount}+`,
                  color: "text-orange-600",
              },
          ]
        : [];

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

    return (
        <section id="achievements" className="py-20 px-6">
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
                        Key{" "}
                        <span className="bg-gradient-to-r from-teal-500 to-orange-500 bg-clip-text text-transparent">
                            Achievements
                        </span>
                    </h2>
                    <p className="text-xl text-gray-600 dark:text-gray-400">
                        {loading
                            ? "Loading real-time GitHub data..."
                            : "Live data from my GitHub profile"}
                    </p>
                    {error && (
                        <p className="text-red-500 dark:text-red-400 mt-2">
                            {error}
                        </p>
                    )}
                </motion.div>

                {/* Stats Section */}
                <motion.div
                    variants={itemVariants}
                    className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16"
                >
                    {loading
                        ? // Loading skeleton
                          Array.from({ length: 4 }).map((_, index) => (
                              <div
                                  key={index}
                                  className="text-center p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg"
                              >
                                  <div className="w-16 h-8 bg-gray-300 dark:bg-gray-600 rounded animate-pulse mx-auto mb-2"></div>
                                  <div className="w-20 h-4 bg-gray-300 dark:bg-gray-600 rounded animate-pulse mx-auto"></div>
                              </div>
                          ))
                        : stats.map((stat) => (
                              <motion.div
                                  key={stat.label}
                                  whileHover={{ scale: 1.05 }}
                                  className="text-center p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg"
                              >
                                  <div
                                      className={`text-3xl font-bold ${stat.color} mb-2`}
                                  >
                                      {stat.value}
                                  </div>
                                  <div className="text-gray-600 dark:text-gray-400 text-sm">
                                      {stat.label}
                                  </div>
                              </motion.div>
                          ))}
                </motion.div>

                {/* Achievements Grid */}
                <div className="grid md:grid-cols-2 gap-8">
                    {loading
                        ? // Loading skeleton for achievements
                          Array.from({ length: 4 }).map((_, index) => (
                              <div
                                  key={index}
                                  className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-xl"
                              >
                                  <div className="flex items-start gap-4">
                                      <div className="w-12 h-12 bg-gray-300 dark:bg-gray-600 rounded-lg animate-pulse"></div>
                                      <div className="flex-1">
                                          <div className="w-20 h-4 bg-gray-300 dark:bg-gray-600 rounded animate-pulse mb-2"></div>
                                          <div className="w-32 h-6 bg-gray-300 dark:bg-gray-600 rounded animate-pulse mb-2"></div>
                                          <div className="w-full h-4 bg-gray-300 dark:bg-gray-600 rounded animate-pulse mb-2"></div>
                                          <div className="w-24 h-4 bg-gray-300 dark:bg-gray-600 rounded animate-pulse"></div>
                                      </div>
                                  </div>
                              </div>
                          ))
                        : achievements.map((achievement) => (
                              <motion.div
                                  key={achievement.id}
                                  variants={itemVariants}
                                  whileHover={{ scale: 1.02 }}
                                  onClick={() => {
                                      if (achievement.id === 1) {
                                          setShowRepositories(true);
                                      } else if (achievement.id === 2) {
                                          setShowActiveProjects(true);
                                      } else if (achievement.id === 3) {
                                          setShowFollowers(true);
                                      } else if (achievement.id === 4) {
                                          setShowTopRepos(true);
                                      } else {
                                          setSelectedAchievement(achievement);
                                      }
                                  }}
                                  className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all cursor-pointer group"
                              >
                                  <div className="flex items-start gap-4">
                                      <div
                                          className={`p-3 rounded-lg bg-gradient-to-r ${achievement.color} group-hover:rotate-12 transition-transform`}
                                      >
                                          <achievement.icon className="w-6 h-6 text-white" />
                                      </div>
                                      <div className="flex-1">
                                          <div className="flex items-center justify-between mb-2">
                                              <span className="text-sm font-medium text-teal-600 dark:text-teal-400">
                                                  {achievement.category}
                                              </span>
                                              <span className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-1">
                                                  <Calendar size={14} />
                                                  {achievement.date}
                                              </span>
                                          </div>
                                          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-teal-600 transition-colors">
                                              {achievement.title}
                                          </h3>
                                          <p className="text-gray-600 dark:text-gray-400 mb-3">
                                              {achievement.description}
                                          </p>
                                          <div className="flex items-center text-teal-600 dark:text-teal-400 text-sm font-medium">
                                              Learn more{" "}
                                              <ExternalLink
                                                  size={14}
                                                  className="ml-1"
                                              />
                                          </div>
                                      </div>
                                  </div>
                              </motion.div>
                          ))}
                </div>

                {/* Achievement Details Modal */}
                {selectedAchievement && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
                        onClick={() => setSelectedAchievement(null)}
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="bg-white dark:bg-gray-800 rounded-2xl p-8 max-w-lg w-full"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="flex items-center gap-4 mb-6">
                                <div
                                    className={`p-3 rounded-lg bg-gradient-to-r ${selectedAchievement.color}`}
                                >
                                    <selectedAchievement.icon className="w-6 h-6 text-white" />
                                </div>
                                <div>
                                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                                        {selectedAchievement.title}
                                    </h3>
                                    <p className="text-teal-600 dark:text-teal-400">
                                        {selectedAchievement.category}
                                    </p>
                                </div>
                            </div>
                            <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                                {selectedAchievement.details}
                            </p>
                            <button
                                onClick={() => setSelectedAchievement(null)}
                                className="w-full bg-gradient-to-r from-teal-500 to-orange-500 text-white py-3 rounded-lg font-semibold hover:shadow-lg transition-all"
                            >
                                Close
                            </button>
                        </motion.div>
                    </motion.div>
                )}

                {/* Repositories Modal */}
                {showRepositories && githubData && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
                        onClick={() => setShowRepositories(false)}
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="bg-white dark:bg-gray-800 rounded-2xl p-8 max-w-4xl w-full max-h-[80vh] overflow-hidden"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="flex items-center gap-4 mb-6">
                                <div className="p-3 rounded-lg bg-gradient-to-r from-green-500 to-blue-500">
                                    <GitBranch className="w-6 h-6 text-white" />
                                </div>
                                <div>
                                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                                        All {githubData.stats.totalRepos} Public
                                        Repositories
                                    </h3>
                                    <p className="text-teal-600 dark:text-teal-400">
                                        Complete list of my GitHub repositories
                                    </p>
                                </div>
                            </div>

                            <div className="overflow-y-auto max-h-96 mb-6">
                                <div className="grid gap-3">
                                    {githubData.repos.map((repo, index) => (
                                        <motion.div
                                            key={repo.id}
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: index * 0.02 }}
                                            className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
                                        >
                                            <div className="flex-1">
                                                <div className="flex items-center gap-3">
                                                    <h4 className="font-semibold text-gray-900 dark:text-white text-sm">
                                                        {repo.name}
                                                    </h4>
                                                    {repo.private && (
                                                        <span className="px-2 py-1 text-xs bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200 rounded">
                                                            Private
                                                        </span>
                                                    )}
                                                    {repo.fork && (
                                                        <span className="px-2 py-1 text-xs bg-teal-100 dark:bg-teal-900 text-teal-800 dark:text-teal-200 rounded">
                                                            Fork
                                                        </span>
                                                    )}
                                                </div>
                                                {repo.description && (
                                                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                                                        {repo.description
                                                            .length > 100
                                                            ? `${repo.description.substring(
                                                                  0,
                                                                  100
                                                              )}...`
                                                            : repo.description}
                                                    </p>
                                                )}
                                                <div className="flex items-center gap-4 mt-2 text-xs text-gray-500 dark:text-gray-400">
                                                    {repo.language && (
                                                        <span className="flex items-center gap-1">
                                                            <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                                                            {repo.language}
                                                        </span>
                                                    )}
                                                    {repo.stargazers_count >
                                                        0 && (
                                                        <span className="flex items-center gap-1">
                                                            <Star size={12} />
                                                            {
                                                                repo.stargazers_count
                                                            }
                                                        </span>
                                                    )}
                                                    <span>
                                                        Updated{" "}
                                                        {new Date(
                                                            repo.updated_at
                                                        ).toLocaleDateString()}
                                                    </span>
                                                </div>
                                            </div>
                                            <a
                                                href={repo.html_url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="p-2 text-teal-600 dark:text-teal-400 hover:bg-teal-50 dark:hover:bg-teal-900 rounded-lg transition-colors"
                                                onClick={(e) =>
                                                    e.stopPropagation()
                                                }
                                            >
                                                <ExternalLink size={16} />
                                            </a>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>

                            <div className="flex gap-3">
                                <button
                                    onClick={() => setShowRepositories(false)}
                                    className="flex-1 bg-gradient-to-r from-teal-500 to-orange-500 text-white py-3 rounded-lg font-semibold hover:shadow-lg transition-all"
                                >
                                    Close
                                </button>
                                <a
                                    href={`https://github.com/${GITHUB_USERNAME}?tab=repositories`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex-1 bg-gray-600 hover:bg-gray-700 text-white py-3 rounded-lg font-semibold text-center transition-all"
                                >
                                    View on GitHub
                                </a>
                            </div>
                        </motion.div>
                    </motion.div>
                )}

                {/* Active Projects Modal */}
                {showActiveProjects && githubData && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
                        onClick={() => setShowActiveProjects(false)}
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="bg-white dark:bg-gray-800 rounded-2xl p-8 max-w-4xl w-full max-h-[80vh] overflow-hidden"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="flex items-center gap-4 mb-6">
                                <div className="p-3 rounded-lg bg-gradient-to-r from-teal-500 to-cyan-500">
                                    <TrendingUp className="w-6 h-6 text-white" />
                                </div>
                                <div>
                                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                                        {githubData.stats.recentActivity} Active
                                        Projects (2025)
                                    </h3>
                                    <p className="text-teal-600 dark:text-teal-400">
                                        Repositories updated this year
                                    </p>
                                </div>
                            </div>

                            <div className="overflow-y-auto max-h-96 mb-6">
                                <div className="grid gap-3">
                                    {githubData.repos
                                        .filter(
                                            (repo) =>
                                                new Date(
                                                    repo.updated_at
                                                ).getFullYear() ===
                                                new Date().getFullYear()
                                        )
                                        .map((repo, index) => (
                                            <motion.div
                                                key={repo.id}
                                                initial={{ opacity: 0, y: 20 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{
                                                    delay: index * 0.05,
                                                }}
                                                className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
                                            >
                                                <div className="flex-1">
                                                    <div className="flex items-center gap-3">
                                                        <h4 className="font-semibold text-gray-900 dark:text-white text-sm">
                                                            {repo.name}
                                                        </h4>
                                                        <span className="px-2 py-1 text-xs bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 rounded">
                                                            Active 2025
                                                        </span>
                                                    </div>
                                                    {repo.description && (
                                                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                                                            {repo.description
                                                                .length > 100
                                                                ? `${repo.description.substring(
                                                                      0,
                                                                      100
                                                                  )}...`
                                                                : repo.description}
                                                        </p>
                                                    )}
                                                    <div className="flex items-center gap-4 mt-2 text-xs text-gray-500 dark:text-gray-400">
                                                        {repo.language && (
                                                            <span className="flex items-center gap-1">
                                                                <div className="w-2 h-2 rounded-full bg-green-500"></div>
                                                                {repo.language}
                                                            </span>
                                                        )}
                                                        <span>
                                                            Last updated:{" "}
                                                            {new Date(
                                                                repo.updated_at
                                                            ).toLocaleDateString()}
                                                        </span>
                                                    </div>
                                                </div>
                                                <a
                                                    href={repo.html_url}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="p-2 text-teal-600 dark:text-teal-400 hover:bg-teal-50 dark:hover:bg-teal-900 rounded-lg transition-colors"
                                                    onClick={(e) =>
                                                        e.stopPropagation()
                                                    }
                                                >
                                                    <ExternalLink size={16} />
                                                </a>
                                            </motion.div>
                                        ))}
                                </div>
                            </div>

                            <div className="flex gap-3">
                                <button
                                    onClick={() => setShowActiveProjects(false)}
                                    className="flex-1 bg-gradient-to-r from-teal-500 to-orange-500 text-white py-3 rounded-lg font-semibold hover:shadow-lg transition-all"
                                >
                                    Close
                                </button>
                                <a
                                    href={`https://github.com/${GITHUB_USERNAME}?tab=repositories`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex-1 bg-gray-600 hover:bg-gray-700 text-white py-3 rounded-lg font-semibold text-center transition-all"
                                >
                                    View on GitHub
                                </a>
                            </div>
                        </motion.div>
                    </motion.div>
                )}

                {/* Followers Modal */}
                {showFollowers && githubData && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
                        onClick={() => setShowFollowers(false)}
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="bg-white dark:bg-gray-800 rounded-2xl p-8 max-w-2xl w-full"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="flex items-center gap-4 mb-6">
                                <div className="p-3 rounded-lg bg-gradient-to-r from-yellow-500 to-orange-500">
                                    <Users className="w-6 h-6 text-white" />
                                </div>
                                <div>
                                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                                        GitHub Community Stats
                                    </h3>
                                    <p className="text-teal-600 dark:text-teal-400">
                                        Building connections in the developer
                                        community
                                    </p>
                                </div>
                            </div>

                            <div className="grid md:grid-cols-2 gap-6 mb-6">
                                <div className="text-center p-6 bg-gray-50 dark:bg-gray-700 rounded-xl">
                                    <div className="text-3xl font-bold text-yellow-600 mb-2">
                                        {githubData.stats.followers}
                                    </div>
                                    <div className="text-gray-600 dark:text-gray-400">
                                        Followers
                                    </div>
                                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                                        Developers following my work
                                    </p>
                                </div>
                                <div className="text-center p-6 bg-gray-50 dark:bg-gray-700 rounded-xl">
                                    <div className="text-3xl font-bold text-orange-600 mb-2">
                                        {githubData.stats.following}
                                    </div>
                                    <div className="text-gray-600 dark:text-gray-400">
                                        Following
                                    </div>
                                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                                        Learning from other developers
                                    </p>
                                </div>
                            </div>

                            <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-6 mb-6">
                                <h4 className="font-semibold text-gray-900 dark:text-white mb-3">
                                    Community Impact
                                </h4>
                                <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                                    <p>
                                        • Building a network of{" "}
                                        {githubData.stats.followers} developers
                                    </p>
                                    <p>
                                        • Contributing to open source projects
                                        across {githubData.stats.languagesCount}{" "}
                                        programming languages
                                    </p>
                                    <p>
                                        • Sharing knowledge through code and
                                        project documentation
                                    </p>
                                    <p>
                                        • Collaborating with the developer
                                        community through GitHub
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-3">
                                <button
                                    onClick={() => setShowFollowers(false)}
                                    className="flex-1 bg-gradient-to-r from-teal-500 to-orange-500 text-white py-3 rounded-lg font-semibold hover:shadow-lg transition-all"
                                >
                                    Close
                                </button>
                                <a
                                    href={`https://github.com/${GITHUB_USERNAME}?tab=followers`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex-1 bg-gray-600 hover:bg-gray-700 text-white py-3 rounded-lg font-semibold text-center transition-all"
                                >
                                    View Followers
                                </a>
                            </div>
                        </motion.div>
                    </motion.div>
                )}

                {/* Top Repositories Modal */}
                {showTopRepos && githubData && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
                        onClick={() => setShowTopRepos(false)}
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="bg-white dark:bg-gray-800 rounded-2xl p-8 max-w-4xl w-full max-h-[80vh] overflow-hidden"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="flex items-center gap-4 mb-6">
                                <div className="p-3 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500">
                                    <Star className="w-6 h-6 text-white" />
                                </div>
                                <div>
                                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                                        Community Recognition
                                    </h3>
                                    <p className="text-teal-600 dark:text-teal-400">
                                        Most starred and forked repositories
                                    </p>
                                </div>
                            </div>

                            <div className="grid md:grid-cols-2 gap-6 mb-6">
                                <div className="text-center p-6 bg-gray-50 dark:bg-gray-700 rounded-xl">
                                    <div className="text-3xl font-bold text-purple-600 mb-2">
                                        {githubData.stats.totalStars}
                                    </div>
                                    <div className="text-gray-600 dark:text-gray-400">
                                        Total Stars
                                    </div>
                                </div>
                                <div className="text-center p-6 bg-gray-50 dark:bg-gray-700 rounded-xl">
                                    <div className="text-3xl font-bold text-pink-600 mb-2">
                                        {githubData.stats.totalForks}
                                    </div>
                                    <div className="text-gray-600 dark:text-gray-400">
                                        Total Forks
                                    </div>
                                </div>
                            </div>

                            <div className="overflow-y-auto max-h-60 mb-6">
                                <h4 className="font-semibold text-gray-900 dark:text-white mb-3">
                                    Top Repositories
                                </h4>
                                <div className="grid gap-3">
                                    {githubData.repos
                                        .filter(
                                            (repo) =>
                                                repo.stargazers_count > 0 ||
                                                repo.forks_count > 0
                                        )
                                        .sort(
                                            (a, b) =>
                                                b.stargazers_count +
                                                b.forks_count -
                                                (a.stargazers_count +
                                                    a.forks_count)
                                        )
                                        .slice(0, 10)
                                        .map((repo, index) => (
                                            <motion.div
                                                key={repo.id}
                                                initial={{ opacity: 0, y: 20 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{
                                                    delay: index * 0.1,
                                                }}
                                                className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg"
                                            >
                                                <div className="flex-1">
                                                    <h5 className="font-semibold text-gray-900 dark:text-white text-sm">
                                                        {repo.name}
                                                    </h5>
                                                    {repo.description && (
                                                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                                                            {repo.description
                                                                .length > 80
                                                                ? `${repo.description.substring(
                                                                      0,
                                                                      80
                                                                  )}...`
                                                                : repo.description}
                                                        </p>
                                                    )}
                                                    <div className="flex items-center gap-4 mt-2 text-xs text-gray-500 dark:text-gray-400">
                                                        {repo.language && (
                                                            <span className="flex items-center gap-1">
                                                                <div className="w-2 h-2 rounded-full bg-purple-500"></div>
                                                                {repo.language}
                                                            </span>
                                                        )}
                                                        <span className="flex items-center gap-1">
                                                            <Star size={12} />
                                                            {
                                                                repo.stargazers_count
                                                            }
                                                        </span>
                                                        <span>
                                                            Forks:{" "}
                                                            {repo.forks_count}
                                                        </span>
                                                    </div>
                                                </div>
                                                <a
                                                    href={repo.html_url}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="p-2 text-teal-600 dark:text-teal-400 hover:bg-teal-50 dark:hover:bg-teal-900 rounded-lg transition-colors"
                                                    onClick={(e) =>
                                                        e.stopPropagation()
                                                    }
                                                >
                                                    <ExternalLink size={16} />
                                                </a>
                                            </motion.div>
                                        ))}
                                </div>
                            </div>

                            <div className="flex gap-3">
                                <button
                                    onClick={() => setShowTopRepos(false)}
                                    className="flex-1 bg-gradient-to-r from-teal-500 to-orange-500 text-white py-3 rounded-lg font-semibold hover:shadow-lg transition-all"
                                >
                                    Close
                                </button>
                                <a
                                    href={`https://github.com/${GITHUB_USERNAME}?tab=repositories&sort=stargazers`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex-1 bg-gray-600 hover:bg-gray-700 text-white py-3 rounded-lg font-semibold text-center transition-all"
                                >
                                    View on GitHub
                                </a>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </motion.div>
        </section>
    );
};

export default Achievements;
