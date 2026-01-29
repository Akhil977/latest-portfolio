"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import portfolioData from "@/data/portfolio.json";
import { useState } from "react";

const FeaturedProjects = () => {
    const featuredProjects = portfolioData.projects.filter(p => p.featured);

    return (
        <section id="projects" className="py-32 container mx-auto px-6">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
            >
                <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6 text-center">
                    Featured <span className="text-neon-blue">Projects</span>
                </h2>
                <p className="text-center text-gray-400 max-w-2xl mx-auto mb-20">
                    Real-world solutions that combine cutting-edge technology with social impact
                </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {featuredProjects.map((project, index) => (
                    <ProjectCard key={project.id} project={project} index={index} />
                ))}
            </div>
        </section>
    );
};

const ProjectCard = ({ project, index }: { project: any; index: number }) => {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="group relative bg-gradient-to-br from-gray-900 to-black border border-white/10 rounded-3xl overflow-hidden hover:border-neon-blue/50 transition-all duration-300"
        >
            {/* Project Image */}
            <div className="relative h-64 overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-neon-blue/20 to-neon-green/20 z-0" />
                <motion.img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover relative z-10 opacity-90 group-hover:opacity-100 transition-opacity"
                    initial={{ scale: 1 }}
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.4 }}
                />

                {/* Category Badge */}
                <div className="absolute top-4 right-4 px-3 py-1 bg-black/70 backdrop-blur-sm rounded-full border border-neon-blue/30 z-20">
                    <span className="text-xs text-neon-blue uppercase tracking-wider">
                        {project.category}
                    </span>
                </div>
            </div>

            {/* Content */}
            <div className="p-8">
                <h3 className="text-2xl font-heading font-bold mb-2 text-white">
                    {project.title}
                </h3>
                <p className="text-neon-green text-sm font-medium mb-4">
                    {project.tagline}
                </p>
                <p className="text-gray-400 mb-6 leading-relaxed">
                    {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.slice(0, 4).map((tech: string, i: number) => (
                        <span
                            key={i}
                            className="px-3 py-1 bg-charcoal border border-white/10 rounded-full text-xs text-gray-300"
                        >
                            {tech}
                        </span>
                    ))}
                </div>

                {/* Highlights */}
                <ul className="space-y-2 mb-6">
                    {project.highlights.slice(0, 3).map((highlight: string, i: number) => (
                        <li key={i} className="text-sm text-gray-500 flex items-start gap-2">
                            <span className="text-neon-blue mt-1">▸</span>
                            <span>{highlight}</span>
                        </li>
                    ))}
                </ul>

                {/* Action */}
                {project.link && (
                    <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-neon-blue hover:text-white transition-colors font-medium"
                    >
                        View Project <ExternalLink size={16} />
                    </a>
                )}
            </div>

            {/* Glow Effect on Hover */}
            <motion.div
                className="absolute -inset-1 bg-gradient-to-r from-neon-blue to-neon-green rounded-3xl opacity-0 group-hover:opacity-20 blur-xl -z-10 transition-opacity duration-500"
                animate={{
                    opacity: isHovered ? 0.2 : 0,
                }}
            />
        </motion.div>
    );
};

export default FeaturedProjects;
