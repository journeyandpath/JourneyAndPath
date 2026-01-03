import React from 'react';
import { motion } from 'framer-motion';
import Header from '@/components/Header';
import heroBg from '@/assets/hero-bg.png';
import BookingForm from './BookingForm';

const HeroSection: React.FC = () => {
  return (
    <section className="relative w-full md:h-[100vh] min-h-screen p-4 md:p-6 flex flex-col overflow-hidden">
      {/* Background Gradient - Limited to 100vh */}
      <div className="absolute inset-x-0 top-0 h-[100vh] bg-gradient-to-b from-[#006BDD] to-white -z-10 pointer-events-none" />

      {/* Header inside hero */}
      <Header />

      {/* Hero Content */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-start pt-12 md:pt-16 px-0 md:px-4">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="font-hermeneus max-w-[960px] text-white text-center text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-[76px] font-normal leading-[1.1] md:leading-[1.2] mb-6 md:mb-8 px-4"
        >
          Plan Your Perfect Journey Without the Stress.
        </motion.h1>

        {/* Hero Image - Positioned behind content */}
        <div className="absolute inset-x-0 top-0 bottom-0 -z-10 pointer-events-none flex justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="w-full md:max-w-[75%] px-4 opacity-40 md:opacity-100 absolute top-[20%] md:top-[25%]"
          >
            <img
              src={heroBg}
              alt="Airplane flying through window"
              className="w-full h-auto object-cover object-top max-h-[65vh] md:max-h-[80vh]"
            />
          </motion.div>
        </div>

        {/* Search Section - Responsive positioning with safer offsets */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="w-full max-w-[1235px] mx-auto mt-40 md:mt-auto mb-6 md:mb-0 md:absolute md:bottom-4 lg:bottom-2 px-0 z-20"
        >
          <div className="md:px-0">
            <BookingForm />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
