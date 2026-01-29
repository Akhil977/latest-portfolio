"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import * as random from "maath/random/dist/maath-random.cjs";
import { useState, useRef, Suspense } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Mail } from "lucide-react";
import Link from "next/link";

function StarField(props: any) {
    const ref = useRef<any>(null);
    const [sphere] = useState(() => random.inSphere(new Float32Array(6000), { radius: 1.5 }));

    useFrame((state, delta) => {
        if (ref.current) {
            ref.current.rotation.x -= delta / 10;
            ref.current.rotation.y -= delta / 15;
        }
    });

    return (
        <group rotation={[0, 0, Math.PI / 4]}>
            <Points ref={ref} positions={sphere} stride={3} frustumCulled={false} {...props}>
                <PointMaterial
                    transparent
                    color="#00F0FF"
                    size={0.002}
                    sizeAttenuation={true}
                    depthWrite={false}
                />
            </Points>
        </group>
    );
}

const Hero = () => {
    return (
        <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-background">
            {/* 3D Background */}
            <div className="absolute inset-0 z-0">
                <Canvas camera={{ position: [0, 0, 1] }}>
                    <Suspense fallback={null}>
                        <StarField />
                    </Suspense>
                </Canvas>
            </div>

            {/* Content Overlay */}
            <div className="relative z-10 container mx-auto px-6">
                <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
                    {/* Left: Text Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="text-center md:text-left"
                    >
                        <span className="inline-block py-1 px-3 rounded-full bg-charcoal border border-neon-blue/30 text-neon-blue text-sm font-medium tracking-wide mb-6 backdrop-blur-sm">
                            Available for New Opportunities
                        </span>

                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400 font-heading">
                            Building the Future <br />
                            <span className="text-white">with Code & AI.</span>
                        </h1>

                        <p className="text-lg md:text-xl text-gray-400 mb-10 leading-relaxed font-light">
                            Full Stack Developer | AI Automation Specialist | Social Impact Innovator
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 md:justify-start justify-center">
                            <Link
                                href="#projects"
                                className="px-8 py-4 bg-neon-blue text-black font-bold rounded-full hover:bg-white transition-all transform hover:scale-105 shadow-[0_0_20px_rgba(0,240,255,0.3)]"
                            >
                                View Work
                            </Link>
                            <Link
                                href="#contact"
                                className="px-8 py-4 bg-transparent border border-white/20 text-white font-medium rounded-full hover:bg-white/10 transition-all flex items-center justify-center gap-2"
                            >
                                Contact Me <Mail size={18} />
                            </Link>
                        </div>
                    </motion.div>

                    {/* Right: Profile Image */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                        className="relative flex justify-center md:justify-end"
                    >
                        <div className="relative w-80 h-80 md:w-96 md:h-96">
                            {/* Glow Effect */}
                            <div className="absolute inset-0 bg-gradient-to-br from-neon-blue/30 to-neon-green/30 rounded-full blur-3xl animate-pulse-glow" />

                            {/* Image Container */}
                            <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-neon-blue/20 shadow-[0_0_50px_rgba(0,240,255,0.3)]">
                                <img
                                    src="/profile.jpg"
                                    alt="Akhil Philip"
                                    className="w-full h-full object-cover"
                                />
                            </div>

                            {/* Decorative Ring */}
                            <motion.div
                                className="absolute -inset-4 rounded-full border-2 border-neon-blue/10"
                                animate={{
                                    rotate: 360,
                                }}
                                transition={{
                                    duration: 20,
                                    repeat: Infinity,
                                    ease: "linear",
                                }}
                            />
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, y: [0, 10, 0] }}
                transition={{ delay: 2, duration: 1.5, repeat: Infinity }}
            >
                <div className="flex flex-col items-center gap-2">
                    <span className="text-xs uppercase tracking-widest">Scroll</span>
                    <ArrowDown size={20} />
                </div>
            </motion.div>
        </section>
    );
};

export default Hero;
