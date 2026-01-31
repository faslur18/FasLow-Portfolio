import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const Portfolio: React.FC = () => {
    const projects = [
        {
            category: 'School Management App',
            title: 'Joy of Drama (JOD)',
            description: 'Cross-platform mobile app for communication and management. Features real-time chat, attendance tracking, and RBAC.',
            image: 'https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?q=80&w=800&auto=format&fit=crop', // Placeholder matching "App" vibe
            tags: ['React Native', 'Firebase', 'TypeScript'],
            rotation: 'rotate-3'
        },
        {
            category: 'ERP System',
            title: 'TIB Inspection & Certification',
            description: 'Multi-tenant ERP for industrial inspection management. Features dynamic template builder, RBAC, and PDF generation.',
            image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop', // Placeholder matching "Dashboard" vibe
            tags: ['React', 'Node.js', 'Redux Toolkit', 'MongoDB'],
            rotation: '-rotate-3'
        }
    ];

    return (
        <section id="portfolio" className="container mx-auto px-6 py-24 bg-gray-50 dark:bg-[#0a0a0a] rounded-[3rem] my-24">
            <div className="text-center mb-20">
                <p className="text-primary font-bold uppercase tracking-widest text-sm mb-4">Portfolio</p>
                <h2 className="text-4xl md:text-5xl font-extrabold">
                    My Recent <span className="font-serif italic text-primary font-normal">Works</span>
                </h2>
            </div>

            <div className="space-y-6">
                {projects.map((project, index) => (
                    <div
                        key={index}
                        className="group relative flex flex-col md:flex-row items-center justify-between p-8 md:p-12 border-b border-gray-200 dark:border-gray-800 hover:bg-white dark:hover:bg-gray-900 transition-all rounded-2xl overflow-hidden"
                    >
                        <div className="flex flex-col gap-4 z-10">
                            <span className="text-primary uppercase text-xs font-bold tracking-widest">{project.category}</span>
                            <h3 className="text-2xl md:text-4xl font-bold">{project.title}</h3>
                            <p className="max-w-md text-gray-500 dark:text-gray-400">{project.description}</p>
                            <div className="flex gap-2 flex-wrap">
                                {project.tags.map(tag => (
                                    <span key={tag} className="px-3 py-1 bg-gray-100 dark:bg-gray-800 rounded-full text-xs font-medium text-gray-600 dark:text-gray-300">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Floating Image Reveal */}
                        <div className="mt-8 md:mt-0 opacity-0 group-hover:opacity-100 transition-all duration-500 scale-90 group-hover:scale-100 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-0 pointer-events-none md:pointer-events-auto">
                            <img
                                src={project.image}
                                alt={project.title}
                                className={`w-64 h-64 rounded-2xl shadow-2xl object-cover ${project.rotation}`}
                            />
                        </div>

                        <div className="w-12 h-12 rounded-full border border-gray-300 dark:border-gray-700 flex items-center justify-center group-hover:bg-primary group-hover:border-primary transition-all z-10 bg-transparent">
                            <ArrowUpRight className="group-hover:text-white transition-colors" />
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Portfolio;
