"use client";

import { motion } from "framer-motion";
import portfolioData from "@/data/portfolio.json";

const TechMarquee = () => {
    const techStack = portfolioData.techStack;

    return (
        <section className="py-16 border-b border-white/5 bg-charcoal/50 backdrop-blur-sm overflow-hidden">
            <div className="container mx-auto px-6 text-center mb-12">
                <p className="text-gray-500 text-sm tracking-widest uppercase">
                    Powering scalable solutions with
                </p>
            </div>

            {/* Infinite Scroll Container */}
            <div className="relative w-full overflow-hidden">
                {/* Gradient Overlays */}
                <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-charcoal/50 to-transparent z-10 pointer-events-none" />
                <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-charcoal/50 to-transparent z-10 pointer-events-none" />

                {/* Scrolling Content */}
                <motion.div
                    className="flex gap-8"
                    animate={{
                        x: [0, -1000],
                    }}
                    transition={{
                        x: {
                            repeat: Infinity,
                            repeatType: "loop",
                            duration: 20,
                            ease: "linear",
                        },
                    }}
                >
                    {/* Duplicate the tech stack for seamless loop */}
                    {[...techStack, ...techStack, ...techStack].map((tech, index) => (
                        <div
                            key={`${tech.name}-${index}`}
                            className="flex items-center justify-center px-6 py-4 bg-gray-900/50 border border-white/10 rounded-xl min-w-[180px] backdrop-blur-sm hover:border-neon-blue/50 transition-all"
                        >
                            <span className="text-white font-medium text-lg whitespace-nowrap">
                                {tech.name}
                            </span>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default TechMarquee;
