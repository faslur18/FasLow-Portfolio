import React from 'react';

const Experience: React.FC = () => {
    const experiences = [
        {
            year: '2024 - Present',
            role: 'Full-Stack Developer',
            company: 'NicorAI',
            description: 'Developing scalable MERN applications and secure APIs.'
        },
        {
            year: '2023',
            role: 'MERN Stack Training',
            company: 'Luminar Technolab',
            description: 'Intensive training in MongoDB, Express, React, Node.js.'
        },
        {
            year: 'Graduated',
            role: 'BCA',
            company: 'Moulana College',
            description: 'Bachelor of Computer Applications.'
        }
    ];

    return (
        <section className="container mx-auto px-6 py-24">
            <div className="text-center mb-16">
                <p className="text-primary font-bold uppercase tracking-widest text-sm mb-4">My Journey</p>
                <h2 className="text-4xl md:text-5xl font-extrabold">
                    Professional <span className="font-serif italic text-primary font-normal">Experience</span>
                </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-5xl mx-auto">
                {experiences.map((exp, index) => (
                    <div
                        key={index}
                        className="text-center p-8 bg-card-light dark:bg-card-dark rounded-3xl border border-gray-100 dark:border-gray-800 relative hover:border-primary/50 transition-colors"
                    >
                        {/* Center Item Pop (Design uses visual hierarchy for middle item, let's replicate logic if needed, or just keep uniform) */}
                        <span className="text-primary text-sm font-bold block mb-4">{exp.year}</span>
                        <h4 className="text-xl font-bold mb-2">{exp.role}</h4>
                        <p className="text-gray-500 font-medium mb-2">{exp.company}</p>
                        <p className="text-gray-400 text-sm">{exp.description}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Experience;
