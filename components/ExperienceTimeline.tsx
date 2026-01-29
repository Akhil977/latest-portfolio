"use client";

import { motion } from "framer-motion";
import portfolioData from "@/data/portfolio.json";

const ExperienceTimeline = () => {
    const experiences = portfolioData.experience;

    return (
        <section id="experience" className="py-32 bg-charcoal/30 relative overflow-hidden">
            {/* Background Grid Effect */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(0,240,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,240,255,0.03)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]" />

            <div className="container mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6 text-center">
                        My <span className="text-neon-green">Journey</span>
                    </h2>
                    <p className="text-center text-gray-400 max-w-2xl mx-auto mb-20 leading-relaxed">
                        From a cybersecurity enthusiast to a full-stack innovator, I don&apos;t just write code—I build solutions that impact the real world.
                    </p>
                </motion.div>

                {/* Timeline */}
                <div className="max-w-4xl mx-auto">
                    <div className="relative">
                        {/* Vertical Line */}
                        <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-neon-blue via-neon-green to-transparent" />

                        {experiences.map((exp, index) => (
                            <motion.div
                                key={exp.id}
                                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: index * 0.2 }}
                                className={`relative mb-16 md:flex md:items-center ${index % 2 === 0 ? "md:flex-row-reverse" : ""
                                    }`}
                            >
                                {/* Timeline Dot */}
                                <div className="absolute left-8 md:left-1/2 w-4 h-4 bg-neon-blue rounded-full shadow-[0_0_20px_rgba(0,240,255,0.8)] transform md:-translate-x-2 z-10 animate-pulse-glow" />

                                {/* Content Card */}
                                <div className={`ml-20 md:ml-0 md:w-[calc(50%-3rem)] ${index % 2 === 0 ? "md:mr-auto md:pr-12" : "md:ml-auto md:pl-12"}`}>
                                    <div className="bg-gray-900/50 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:border-neon-blue/50 transition-all group">
                                        {/* Period Badge */}
                                        <span className="inline-block px-3 py-1 bg-neon-blue/10 border border-neon-blue/30 rounded-full text-xs text-neon-blue mb-3">
                                            {exp.period}
                                        </span>

                                        <h3 className="text-xl font-heading font-bold text-white mb-2">
                                            {exp.title}
                                        </h3>
                                        <p className="text-neon-green font-medium mb-1">
                                            {exp.organization}
                                        </p>
                                        <p className="text-gray-500 text-sm mb-4">
                                            📍 {exp.location}
                                        </p>
                                        <p className="text-gray-400 leading-relaxed mb-4">
                                            {exp.description}
                                        </p>

                                        {/* Achievements */}
                                        <ul className="space-y-2">
                                            {exp.achievements.slice(0, 3).map((achievement: string, i: number) => (
                                                <li key={i} className="text-sm text-gray-500 flex items-start gap-2">
                                                    <span className="text-neon-blue mt-1">▸</span>
                                                    <span>{achievement}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Education Section */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mt-20 max-w-3xl mx-auto"
                >
                    <h3 className="text-2xl font-heading font-bold text-center mb-10">
                        Education
                    </h3>
                    <div className="grid md:grid-cols-2 gap-6">
                        {portfolioData.education.map((edu, index) => (
                            <div
                                key={index}
                                className="bg-gray-900/30 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:border-neon-green/50 transition-all"
                            >
                                <h4 className="font-bold text-white mb-2">{edu.degree}</h4>
                                <p className="text-neon-green text-sm mb-1">{edu.institution}</p>
                                <p className="text-gray-500 text-xs">{edu.location} • {edu.period}</p>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default ExperienceTimeline;
