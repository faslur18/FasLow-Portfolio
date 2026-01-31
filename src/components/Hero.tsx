import React from 'react';
import { motion } from 'framer-motion';

import myPhoto2 from '../assets/myPhoto2.png';

const Hero: React.FC = () => {
    return (
        <section className="min-h-screen pt-24 pb-12 flex flex-col items-center justify-center relative overflow-hidden bg-[#f8f7f2] dark:bg-[#0f0f0f]">

            {/* Background Gradients */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] -mr-[200px] -mt-[200px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] -ml-[200px] -mb-[200px] pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10 flex flex-col items-center">

                {/* Design Cluster */}
                <div className="relative w-full max-w-5xl mx-auto flex flex-col items-center">

                    {/* Top Text: FULL STACK */}
                    <motion.h1
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-[12vw] md:text-7xl lg:text-[8rem] font-grotesk font-bold uppercase leading-none tracking-tighter text-gray-900 dark:text-white z-0 text-center md:text-left w-full pl-0 md:pl-10 mb-6 md:mb-10 lg:mb-20"
                    >
                        Full Stack</motion.h1>

                    {/* Star Icon Decoration (Floating Right) */}
                    <motion.div
                        initial={{ opacity: 0, rotate: 0 }}
                        animate={{ opacity: 1, rotate: 360 }}
                        transition={{
                            opacity: { duration: 1, delay: 0.5 },
                            rotate: { duration: 10, repeat: Infinity, ease: "linear" }
                        }}
                        className="absolute right-[0%] top-[-12%] text-gray-900 dark:text-white hidden md:block"
                    >
                        <svg width="60" height="60" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-12 h-12 md:w-16 md:h-16">
                            <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" stroke="currentColor" strokeWidth="1.5" fill="none" />
                        </svg>
                    </motion.div>

                    {/* Middle Layer: Image Only */}
                    <div className="relative -mt-6 md:-mt-20 lg:-mt-52 ml-0 md:ml-10 w-full flex justify-center md:justify-start items-center">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="relative z-10"
                        >
                            <img
                                src={myPhoto2}
                                alt="Faslu Rahman"
                                className="w-[300px] h-[350px] md:w-[350px] md:h-[450px] object-cover object-top filter grayscale hover:grayscale-0 transition-all duration-700"
                                style={{ maskImage: 'linear-gradient(black 80%, transparent)' }}
                            />
                        </motion.div>
                    </div>

                    {/* Foreground Text: Web and Mobile (Independent) */}
                    <div className="absolute top-[50%] md:top-[40%] left-0 md:left-[20%] w-full md:w-auto z-20 flex justify-center md:block pointer-events-none">
                        <motion.p
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                            className="font-serif italic text-primary text-3xl md:text-5xl lg:text-8xl whitespace-nowrap"
                        >
                            Web and Mobile
                        </motion.p>
                    </div>

                    {/* Bottom Text: DEVELOPER */}
                    <motion.h1
                        initial={{ opacity: 0, y: -50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-[12vw] md:text-7xl lg:text-[8rem] font-grotesk font-bold uppercase leading-none tracking-tighter text-gray-900 dark:text-white z-0 -mt-6 md:-mt-10 lg:-mt-32 relative text-center md:text-right w-full translate-x-0 md:translate-x-50"
                    >
                        Developer
                    </motion.h1>

                </div>

            </div>
        </section>
    );
};

export default Hero;
