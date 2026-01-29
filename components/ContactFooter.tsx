"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Linkedin, Github, Send } from "lucide-react";
import portfolioData from "@/data/portfolio.json";
import { useState } from "react";

const ContactFooter = () => {
    const { personalInfo } = portfolioData;
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: "",
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // For now, open email client
        window.location.href = `mailto:${personalInfo.email}?subject=Hello from ${formData.name}&body=${formData.message}`;
    };

    return (
        <footer id="contact" className="relative bg-black border-t border-white/10 overflow-hidden">
            {/* Background Effect */}
            <div className="absolute inset-0 bg-gradient-to-b from-charcoal/50 to-black" />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-neon-blue/5 rounded-full blur-3xl" />

            <div className="relative z-10 container mx-auto px-6 py-20">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="max-w-4xl mx-auto"
                >
                    {/* Header */}
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
                            Let&apos;s Build Something <span className="text-neon-blue">Meaningful</span>
                        </h2>
                        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                            Open for collaborations, new opportunities, and ambitious projects that make a difference.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-12 mb-16">
                        {/* Contact Info */}
                        <div className="space-y-6">
                            <h3 className="text-xl font-heading font-bold mb-6">Get In Touch</h3>

                            <a
                                href={`mailto:${personalInfo.email}`}
                                className="flex items-center gap-4 p-4 bg-gray-900/50 border border-white/10 rounded-xl hover:border-neon-blue/50 transition-all group"
                            >
                                <div className="p-3 bg-neon-blue/10 rounded-lg group-hover:bg-neon-blue/20 transition-colors">
                                    <Mail className="text-neon-blue" size={20} />
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500 uppercase tracking-wider">Email</p>
                                    <p className="text-white font-medium">{personalInfo.email}</p>
                                </div>
                            </a>

                            <a
                                href={`tel:${personalInfo.phone}`}
                                className="flex items-center gap-4 p-4 bg-gray-900/50 border border-white/10 rounded-xl hover:border-neon-green/50 transition-all group"
                            >
                                <div className="p-3 bg-neon-green/10 rounded-lg group-hover:bg-neon-green/20 transition-colors">
                                    <Phone className="text-neon-green" size={20} />
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500 uppercase tracking-wider">Phone</p>
                                    <p className="text-white font-medium">{personalInfo.phone}</p>
                                </div>
                            </a>

                            <div className="flex items-center gap-4 p-4 bg-gray-900/50 border border-white/10 rounded-xl">
                                <div className="p-3 bg-white/10 rounded-lg">
                                    <MapPin className="text-white" size={20} />
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500 uppercase tracking-wider">Location</p>
                                    <p className="text-white font-medium">{personalInfo.location}</p>
                                </div>
                            </div>

                            {/* Social Links */}
                            <div className="flex gap-4 pt-4">
                                <a
                                    href={personalInfo.linkedin}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-3 bg-gray-900 border border-white/10 rounded-lg hover:border-neon-blue hover:bg-neon-blue/10 transition-all"
                                >
                                    <Linkedin size={24} className="text-white" />
                                </a>
                                <a
                                    href={personalInfo.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-3 bg-gray-900 border border-white/10 rounded-lg hover:border-neon-blue hover:bg-neon-blue/10 transition-all"
                                >
                                    <Github size={24} className="text-white" />
                                </a>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <h3 className="text-xl font-heading font-bold mb-6">Send a Message</h3>

                            <input
                                type="text"
                                placeholder="Your Name"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                required
                                className="w-full px-4 py-3 bg-gray-900/50 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-neon-blue focus:outline-none transition-colors"
                            />

                            <input
                                type="email"
                                placeholder="Your Email"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                required
                                className="w-full px-4 py-3 bg-gray-900/50 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-neon-blue focus:outline-none transition-colors"
                            />

                            <textarea
                                placeholder="Your Message"
                                value={formData.message}
                                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                required
                                rows={5}
                                className="w-full px-4 py-3 bg-gray-900/50 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-neon-blue focus:outline-none transition-colors resize-none"
                            />

                            <button
                                type="submit"
                                className="w-full px-6 py-3 bg-neon-blue text-black font-bold rounded-xl hover:bg-white transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(0,240,255,0.3)] hover:shadow-[0_0_30px_rgba(0,240,255,0.5)]"
                            >
                                Send Message <Send size={18} />
                            </button>
                        </form>
                    </div>

                    {/* Footer Bottom */}
                    <div className="border-t border-white/10 pt-8 text-center">
                        <p className="text-gray-500 text-sm">
                            &copy; {new Date().getFullYear()} {personalInfo.name}. Built with Next.js, React Three Fiber & Framer Motion.
                        </p>
                        <p className="text-gray-600 text-xs mt-2">
                            Designed for impact. Coded with passion. 💚
                        </p>
                    </div>
                </motion.div>
            </div>
        </footer>
    );
};

export default ContactFooter;
