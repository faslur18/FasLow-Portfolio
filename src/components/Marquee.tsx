import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const Marquee: React.FC = () => {
    const items = [
        "Full Stack Development",
        "React Native",
        "ReactJS",
        "NodeJS",
        "UI/UX Implementation",
        "API Integration",
        "Secure Auth"
    ];

    // Duplicate content to ensure seamless looping
    const marqueeItems = [...items, ...items, ...items, ...items];

    return (
        <div className="bg-black py-6 overflow-hidden border-y border-gray-800 relative z-20 -rotate-1 transform origin-left scale-105">
            <motion.div
                className="flex items-center whitespace-nowrap"
                animate={{ x: "-100%" }}
                transition={{
                    repeat: Infinity,
                    ease: "linear",
                    duration: 20
                }}
            >
                {marqueeItems.map((item, index) => (
                    <div key={index} className="flex items-center pr-12 text-white font-grotesk font-bold uppercase text-2xl tracking-widest">
                        <span className="mr-8">{item}</span>
                        <span className="text-primary"><Star className="w-6 h-6 fill-current" /></span>
                    </div>
                ))}
            </motion.div>
        </div>
    );
};

export default Marquee;
