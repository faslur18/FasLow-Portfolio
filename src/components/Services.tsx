import React from 'react';
import { Layout, Smartphone, Database, ArrowRight } from 'lucide-react';

const Services: React.FC = () => {
    const services = [
        {
            title: 'Full-Stack Web Dev',
            description: 'Building scalable web applications using MongoDB, Express.js, React, and Node.js. Optimized for performance and SEO.',
            icon: <Layout className="w-8 h-8" />,
            theme: 'light'
        },
        {
            title: 'Mobile App Development',
            description: 'Creating unified cross-platform mobile experiences with React Native. Production-ready apps for iOS and Android.',
            icon: <Smartphone className="w-8 h-8 text-white" />,
            theme: 'dark'
        },
        {
            title: 'Enterprise Solutions',
            description: 'Architecting robust ERP systems, secure APIs (JWT), and cloud integrations with Azure & Firebase.',
            icon: <Database className="w-8 h-8" />,
            theme: 'light'
        }
    ];

    return (
        <section id="services" className="container mx-auto px-6 py-24">
            <div className="text-center mb-16">
                <p className="text-primary font-bold uppercase tracking-widest text-sm mb-4">My Services</p>
                <h2 className="text-4xl md:text-5xl font-extrabold mb-4">
                    What I <span className="font-serif italic text-primary font-normal">Can Do</span> For You
                </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {services.map((service, index) => (
                    <div
                        key={index}
                        className={`group p-10 rounded-3xl border transition-all hover:shadow-2xl hover:-translate-y-2 relative overflow-hidden flex flex-col justify-between h-full
                ${service.theme === 'dark'
                                ? 'bg-gray-900 dark:bg-black border-gray-800 text-white'
                                : 'bg-card-light dark:bg-card-dark border-gray-100 dark:border-gray-800 hover:border-primary/30'
                            }`}
                    >
                        {/* Dark Card Decoration */}
                        {service.theme === 'dark' && (
                            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full -mr-16 -mt-16 transition-transform group-hover:scale-150 duration-700"></div>
                        )}

                        <div>
                            <div
                                className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-8 transition-colors
                        ${service.theme === 'dark'
                                        ? 'bg-primary'
                                        : 'bg-primary/10 group-hover:bg-primary'
                                    }`}
                            >
                                <span
                                    className={`transition-colors text-3xl
                            ${service.theme === 'dark'
                                            ? 'text-white'
                                            : 'text-primary group-hover:text-white'
                                        }`}
                                >
                                    {service.icon}
                                </span>
                            </div>
                            <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                            <p
                                className={`mb-6 leading-relaxed
                        ${service.theme === 'dark'
                                        ? 'text-gray-400'
                                        : 'text-gray-500 dark:text-gray-400'
                                    }`}
                            >
                                {service.description}
                            </p>
                        </div>

                        <a href="#contact" className={`font-bold flex items-center gap-2 group-hover:gap-4 transition-all uppercase text-sm
                 ${service.theme === 'dark' ? 'text-white' : 'text-primary'}`}>
                            Learn More <ArrowRight className="w-4 h-4" />
                        </a>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Services;
