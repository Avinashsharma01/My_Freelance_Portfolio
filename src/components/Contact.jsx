/* eslint-disable no-unused-vars */
import React, { useState } from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
    Mail,
    Phone,
    MapPin,
    Send,
    Github,
    Linkedin,
    MessageSquare,
    Twitter,
    Users,
    FileText,
    Hash,
    MessageCircle,
    ArrowRight,
} from "lucide-react";

const Contact = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-50px" });
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        // Handle form submission here
        console.log("Form submitted:", formData);
        setTimeout(() => {
            setIsSubmitting(false);
            setFormData({ name: "", email: "", subject: "", message: "" });
        }, 1000);
    };

    const contactInfo = [
        {
            icon: Mail,
            title: "Email",
            value: "avinashsharma31384@gmail.com",
            href: "mailto:avinashsharma31384@gmail.com",
        },
        {
            icon: Phone,
            title: "Phone",
            value: "+91 6201693634",
            href: "tel:+916201693634",
        },
        {
            icon: MapPin,
            title: "Location",
            value: "India",
            href: "#",
        },
    ];

    const socialLinks = [
        { icon: Github, name: "GitHub", href: "https://github.com/Avinashsharma01" },
        { icon: Linkedin, name: "LinkedIn", href: "https://www.linkedin.com/in/avinash-sharma-1a4251244/" },
        { icon: Twitter, name: "Twitter", href: "https://x.com/Avinas01101000" },
        { icon: Users, name: "Discord", href: "https://discord.gg/VyfAZmPr" },
        { icon: Hash, name: "Threads", href: "https://www.threads.com/@avinash_sharma01010" },
        { icon: FileText, name: "Medium", href: "https://medium.com/@avinashsharma31384" },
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
        <section id="contact" className="py-20 md:py-28 px-4 md:px-6">
            <motion.div
                ref={ref}
                variants={containerVariants}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                className="container mx-auto max-w-6xl"
            >
                {/* Section header */}
                <motion.div variants={itemVariants} className="text-center mb-16">
                    <span className="section-subtitle text-teal-600 dark:text-teal-400 mb-3 block">
                        Get In Touch
                    </span>
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
                        Let's Build Something{" "}
                        <span className="bg-gradient-to-r from-teal-500 to-orange-500 bg-clip-text text-transparent">
                            Together
                        </span>
                    </h2>
                    <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                        Have a project in mind or looking for a developer? I'm currently
                        accepting freelance work and open to full-time opportunities.
                    </p>
                </motion.div>

                {/* Quick action cards */}
                <motion.div
                    variants={itemVariants}
                    className="grid md:grid-cols-3 gap-4 mb-12"
                >
                    {/* Email CTA */}
                    <a
                        href="mailto:avinashsharma31384@gmail.com?subject=Project%20Inquiry"
                        className="group flex items-center gap-4 p-5 bg-white dark:bg-gray-800/60 rounded-xl border border-gray-100 dark:border-gray-700/50 hover:border-teal-500/30 transition-all hover:shadow-lg hover:shadow-teal-500/5"
                    >
                        <div className="p-3 bg-teal-500/10 dark:bg-teal-500/15 rounded-xl shrink-0 group-hover:scale-105 transition-transform">
                            <Mail className="w-6 h-6 text-teal-600 dark:text-teal-400" />
                        </div>
                        <div>
                            <h4 className="font-semibold text-gray-900 dark:text-white text-sm">Email Me</h4>
                            <p className="text-xs text-gray-500 dark:text-gray-400">For project inquiries</p>
                        </div>
                    </a>

                    {/* WhatsApp CTA */}
                    <a
                        href="https://wa.me/916201693634?text=Hi%20Avinash%2C%20I'd%20like%20to%20discuss%20a%20project%20with%20you."
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center gap-4 p-5 bg-white dark:bg-gray-800/60 rounded-xl border border-gray-100 dark:border-gray-700/50 hover:border-emerald-500/30 transition-all hover:shadow-lg hover:shadow-emerald-500/5"
                    >
                        <div className="p-3 bg-emerald-500/10 dark:bg-emerald-500/15 rounded-xl shrink-0 group-hover:scale-105 transition-transform">
                            <MessageCircle className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                        </div>
                        <div>
                            <h4 className="font-semibold text-gray-900 dark:text-white text-sm">WhatsApp</h4>
                            <p className="text-xs text-gray-500 dark:text-gray-400">Quick response guaranteed</p>
                        </div>
                    </a>

                    {/* Availability indicator */}
                    <div className="flex items-center gap-4 p-5 bg-gradient-to-r from-teal-500/5 to-orange-500/5 dark:from-teal-500/10 dark:to-orange-500/10 rounded-xl border border-teal-500/10 dark:border-teal-500/15">
                        <div className="relative p-3 bg-emerald-500/10 dark:bg-emerald-500/15 rounded-xl shrink-0">
                            <span className="relative flex h-2.5 w-2.5 absolute -top-0.5 -right-0.5">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
                            </span>
                            <Phone className="w-6 h-6 text-teal-600 dark:text-teal-400" />
                        </div>
                        <div>
                            <h4 className="font-semibold text-gray-900 dark:text-white text-sm">Currently Available</h4>
                            <p className="text-xs text-gray-500 dark:text-gray-400">Response within 24 hours</p>
                        </div>
                    </div>
                </motion.div>

                <div className="grid lg:grid-cols-2 gap-10">
                    {/* Left column — info + socials */}
                    <motion.div variants={itemVariants} className="space-y-6">
                        <div>
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                                Looking for a Developer?
                            </h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                                Whether you're a startup needing an MVP, a business looking for a
                                custom web application, or a recruiter with an exciting opportunity — I'd
                                love to hear from you. Let's discuss how I can help bring your ideas to life.
                            </p>
                        </div>

                        {/* Contact details */}
                        <div className="space-y-3">
                            {contactInfo.map((info) => (
                                <a
                                    key={info.title}
                                    href={info.href}
                                    className="flex items-center gap-3 p-3.5 bg-white dark:bg-gray-800/60 rounded-xl border border-gray-100 dark:border-gray-700/50 hover:border-teal-500/20 transition-all group"
                                >
                                    <div className="p-2 bg-gray-50 dark:bg-gray-700/50 rounded-lg shrink-0 group-hover:bg-teal-500/10 transition-colors">
                                        <info.icon className="w-4 h-4 text-gray-500 dark:text-gray-400 group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors" />
                                    </div>
                                    <div>
                                        <div className="text-xs text-gray-400 dark:text-gray-500 font-medium">{info.title}</div>
                                        <div className="text-sm text-gray-700 dark:text-gray-300">{info.value}</div>
                                    </div>
                                </a>
                            ))}
                        </div>

                        {/* Social links */}
                        <div>
                            <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">
                                Follow Me
                            </h4>
                            <div className="flex flex-wrap gap-2.5">
                                {socialLinks.map((social) => (
                                    <a
                                        key={social.name}
                                        href={social.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="p-2.5 bg-gray-100 dark:bg-gray-800/80 rounded-lg text-gray-500 dark:text-gray-400 hover:text-teal-600 dark:hover:text-teal-400 hover:bg-teal-50 dark:hover:bg-teal-900/20 transition-all"
                                        title={social.name}
                                        aria-label={`Follow on ${social.name}`}
                                    >
                                        <social.icon size={18} />
                                    </a>
                                ))}
                            </div>
                        </div>
                    </motion.div>

                    {/* Right column — Contact form */}
                    <motion.div variants={itemVariants}>
                        <div className="bg-white dark:bg-gray-800/60 rounded-2xl p-6 md:p-8 border border-gray-100 dark:border-gray-700/50">
                            <div className="flex items-center gap-2.5 mb-6">
                                <MessageSquare className="w-5 h-5 text-teal-500" />
                                <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                                    Send a Message
                                </h3>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label
                                            htmlFor="contact-name"
                                            className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1.5"
                                        >
                                            Name
                                        </label>
                                        <input
                                            type="text"
                                            id="contact-name"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-700/50 border border-gray-200 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-teal-500/40 focus:border-teal-500 dark:text-white transition-all text-sm outline-none"
                                            placeholder="Your name"
                                        />
                                    </div>
                                    <div>
                                        <label
                                            htmlFor="contact-email"
                                            className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1.5"
                                        >
                                            Email
                                        </label>
                                        <input
                                            type="email"
                                            id="contact-email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-700/50 border border-gray-200 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-teal-500/40 focus:border-teal-500 dark:text-white transition-all text-sm outline-none"
                                            placeholder="your@email.com"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label
                                        htmlFor="contact-subject"
                                        className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1.5"
                                    >
                                        Subject
                                    </label>
                                    <input
                                        type="text"
                                        id="contact-subject"
                                        name="subject"
                                        value={formData.subject}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-700/50 border border-gray-200 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-teal-500/40 focus:border-teal-500 dark:text-white transition-all text-sm outline-none"
                                        placeholder="Project inquiry, freelance work, etc."
                                    />
                                </div>

                                <div>
                                    <label
                                        htmlFor="contact-message"
                                        className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1.5"
                                    >
                                        Message
                                    </label>
                                    <textarea
                                        id="contact-message"
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                        rows={4}
                                        className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-700/50 border border-gray-200 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-teal-500/40 focus:border-teal-500 dark:text-white transition-all resize-none text-sm outline-none"
                                        placeholder="Tell me about your project, timeline, and budget..."
                                    />
                                </div>

                                <motion.button
                                    type="submit"
                                    disabled={isSubmitting}
                                    whileHover={{ scale: 1.01 }}
                                    whileTap={{ scale: 0.99 }}
                                    className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-teal-500 to-orange-500 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-teal-500/20 transition-all text-sm disabled:opacity-60"
                                >
                                    <Send size={16} />
                                    {isSubmitting ? "Sending..." : "Send Message"}
                                </motion.button>
                            </form>
                        </div>
                    </motion.div>
                </div>
            </motion.div>
        </section>
    );
};

export default Contact;
