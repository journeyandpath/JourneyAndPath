import React from 'react';
import { motion } from 'framer-motion';

const StatsSection: React.FC = () => {
    const stats = [
        {
            number: "5000+",
            label: "Happy Clients",
        },
        {
            number: "120+",
            label: "Destinations",
        },
        {
            number: "50+",
            label: "Tour Guides",
        },
        {
            number: "100+",
            label: "Travel Packages",
        },
    ];

    return (
        <section className="bg-[#006BDD] py-16 px-4 md:px-16">
            <div className="max-w-[1400px] mx-auto">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="flex flex-col items-center justify-center text-center group cursor-default"
                        >
                            <h3 className="text-4xl md:text-5xl font-bold text-white mb-2 font-poly transition-colors duration-300">
                                {stat.number}
                            </h3>
                            <p className="text-white/80 text-sm md:text-base font-medium uppercase tracking-wider group-hover:text-white transition-colors duration-300">
                                {stat.label}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default StatsSection;
