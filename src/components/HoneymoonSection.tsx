import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Star, MapPin, ArrowRight } from 'lucide-react';
import honeymoonBg from '@/assets/honeymoon-bg.png';

const HoneymoonSection: React.FC = () => {
    return (
        <section className="relative w-full min-h-[700px] flex items-center overflow-hidden py-20 px-4 md:px-16">
            {/* Background Image with subtle zoom effect */}
            <motion.div
                initial={{ scale: 1.1 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="absolute inset-0 z-0"
            >
                <img
                    src={honeymoonBg}
                    alt="Luxury Honeymoon Destination"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/20" />
            </motion.div>

            <div className="max-w-[1400px] mx-auto w-full relative z-10">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="max-w-xl bg-white/10 backdrop-blur-xl border border-white/20 p-8 md:p-12 rounded-xl shadow-2xl relative overflow-hidden group"
                >
                    {/* Decorative element */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16 blur-3xl group-hover:bg-white/10 transition-colors" />

                    <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6 border border-white/10">
                        <Heart className="w-4 h-4 text-white fill-white" />
                        <span className="text-white text-xs font-semibold uppercase tracking-widest leading-none">Curated Romantic Escapes</span>
                    </div>

                    <h2 className="font-hermeneus text-white text-4xl md:text-6xl font-normal mb-6 leading-tight">
                        Escape to Your <br />
                        <span className="text-white/80 italic font-medium">Private Paradise</span>
                    </h2>

                    <p className="text-white/90 text-lg mb-10 leading-relaxed font-light">
                        Celebrate your new chapter with ultra-luxury stays, candle-lit dinners under the stars,
                        and breathtaking exotic locations tailored just for you.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
                        {[
                            { icon: Star, text: "Luxury Resorts" },
                            { icon: MapPin, text: "Exotic Islands" },
                            { icon: Heart, text: "Private Dining" },
                            { icon: MapPin, text: "VIP Transfers" }
                        ].map((item, i) => (
                            <div key={i} className="flex items-center gap-3">
                                <div className="p-2 bg-white/10 rounded-lg">
                                    <item.icon className="w-4 h-4 text-white" />
                                </div>
                                <span className="text-white text-sm font-medium">{item.text}</span>
                            </div>
                        ))}
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4">
                        <button className="bg-white text-[#13110C] hover:bg-white/90 text-lg font-medium px-8 py-4 rounded-[6px] flex items-center justify-center gap-2 transition-all group/btn">
                            Plan Your Honeymoon
                            <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
                        </button>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default HoneymoonSection;
