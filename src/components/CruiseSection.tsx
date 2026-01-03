import React from 'react';
import { motion } from 'framer-motion';
import { Ship, Music, Utensils, Zap, ArrowRight, Anchor, Star } from 'lucide-react';
import { ModernButton } from './ui/ModernButton';

const CruiseSection: React.FC = () => {
    const cruiseBg = "https://etimg.etb2bimg.com/photo/120087867.cms";

    return (
        <section className="relative w-full min-h-[800px] flex items-stretch overflow-hidden bg-[#000B1A]">
            {/* Left: Immersive Image with Liquid Mask effect */}
            <div className="hidden lg:block relative w-[60%] overflow-hidden">
                <motion.div
                    initial={{ scale: 1.1, x: -20 }}
                    whileInView={{ scale: 1, x: 0 }}
                    transition={{ duration: 2, ease: "easeOut" }}
                    className="absolute inset-0"
                >
                    <img
                        src={cruiseBg}
                        alt="Cordelia Cruise"
                        className="w-full h-full object-cover"
                    />
                    {/* Gradient transition to content panel */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#000B1A]" />
                </motion.div>

                {/* Floating Interactive Highlights */}
                <motion.div
                    animate={{ y: [0, -20, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-[25%] left-[40%] p-6 bg-white/5 backdrop-blur-md border border-white/10 rounded-xl flex items-center gap-4 z-20"
                >
                    <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center">
                        <Anchor className="w-6 h-6 text-white" />
                    </div>
                    <div>
                        <p className="text-white text-sm font-semibold">Multiple Ports</p>
                        <p className="text-white/60 text-xs">Explore Destinations</p>
                    </div>
                </motion.div>

                <motion.div
                    animate={{ y: [0, 20, 0] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                    className="absolute bottom-[20%] left-[5%] p-6 bg-white/5 backdrop-blur-md border border-white/10 rounded-xl flex items-center gap-4 z-20"
                >
                    <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center">
                        <Star className="w-6 h-6 text-white" />
                    </div>
                    <div>
                        <p className="text-white text-sm font-semibold">5-Star Luxury</p>
                        <p className="text-white/60 text-xs">Premium Experience</p>
                    </div>
                </motion.div>
            </div>

            {/* Right: Deep Navy Content Panel */}
            <div className="w-full lg:w-[40%] bg-[#000B1A] relative flex items-center p-8 md:p-16 lg:p-20 z-30">
                {/* Background Watermark */}
                <div className="absolute top-10 right-0 text-[12rem] font-bold text-white/[0.02] select-none pointer-events-none -mr-20">
                    CRUISE
                </div>

                <div className="max-w-md w-full relative">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="inline-flex items-center gap-3 mb-8">
                            <div className="h-[1px] w-12 bg-[#006BDD]" />
                            <span className="text-[#006BDD] text-sm font-semibold tracking-[0.3em] uppercase">Private Charter</span>
                        </div>

                        <h2 className="font-hermeneus text-white text-5xl md:text-7xl font-normal mb-8 leading-[1.1]">
                            The Ocean's <br />
                            <span className="italic relative">
                                Finest Hour
                                <svg className="absolute -bottom-2 left-0 w-full h-2 text-[#006BDD]/40" viewBox="0 0 100 10" preserveAspectRatio="none">
                                    <path d="M0 5 Q 25 0, 50 5 T 100 5" fill="none" stroke="currentColor" strokeWidth="2" />
                                </svg>
                            </span>
                        </h2>

                        <p className="text-white/70 text-lg mb-12 leading-relaxed font-light">
                            Welcome to a realm where the horizon is your host. Cordelia Cruises redefines the
                            maritime journey with an obsession for detail, from starlight dining to
                            unrivaled theatre on the waves.
                        </p>

                        <div className="space-y-8 mb-16">
                            {[
                                { title: "Grand Theatre", icon: Music, desc: "Broadway-style entertainment" },
                                { title: "Infinity Dining", icon: Utensils, desc: "Cuisine from world-class chefs" },
                                { title: "The Marquee", icon: Zap, desc: "Bespoke casino & lounge" }
                            ].map((item, i) => (
                                <div key={i} className="group flex gap-6 items-start">
                                    <div className="mt-1 w-12 h-12 bg-white/5 group-hover:bg-[#006BDD]/10 rounded-xl flex items-center justify-center transition-colors">
                                        <item.icon className="w-5 h-5 text-[#006BDD]" />
                                    </div>
                                    <div>
                                        <h4 className="text-white text-lg font-medium mb-1">{item.title}</h4>
                                        <p className="text-white/40 text-sm leading-relaxed">{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <ModernButton className="w-fit">
                            Commission Your Trip
                        </ModernButton>
                    </motion.div>
                </div>
            </div>

            {/* Mobile-only background for mobile view */}
            <div className="lg:hidden absolute inset-0 z-0">
                <img src={cruiseBg} alt="Cruise" className="w-full h-full object-cover opacity-20" />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#000B1A]" />
            </div>
        </section>
    );
};

export default CruiseSection;
