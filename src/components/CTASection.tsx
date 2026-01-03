import React from 'react';
import { MoveRight, Phone } from 'lucide-react';
import { motion } from 'framer-motion';
import { ModernButton } from './ui/ModernButton';
import heroBg from '@/assets/hero-background.jpg';

const CTASection: React.FC = () => {
  return (
    <section className="py-20 px-4 md:px-16">
      <div className="max-w-[1400px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative rounded-xl overflow-hidden min-h-[500px] flex items-center justify-center text-center px-6"
        >
          {/* Background Image */}
          <img
            src={heroBg}
            alt="Travel Background"
            className="absolute inset-0 w-full h-full object-cover grayscale"
          />

          {/* Light Black Overlay - User requested "light black shade" */}
          <div className="absolute inset-0 bg-black/5" />

          {/* Content */}
          <div className="relative z-10 max-w-4xl mx-auto">
            <h2 className="font-hermeneus text-5xl md:text-5xl text-[#13110C] mb-8 leading-7">
              Ready to Plan Your Next Journey?
            </h2>

            <p className="text-[#13110C]/90 text-lg md:text-xl font-light mb-12 max-w-2xl mx-auto leading-relaxed">
              We handle everything from visas to flights and hotels. Let us make your pilgrimage seamless and memorable.
            </p>

            <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
              <ModernButton variant="black" icon={MoveRight}>
                Book Your Trip Now
              </ModernButton>

              <button className="bg-white/30 backdrop-blur-md border border-black/10 text-[#13110C] text-lg font-medium px-10 py-5 rounded-[6px] flex items-center gap-3 hover:bg-white/50 transition-all duration-300">
                Contact Support
                <Phone className="w-5 h-5" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
