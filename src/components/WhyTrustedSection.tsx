import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import travelerImage from '@/assets/traveler.png';

const features = [
  {
    id: 1,
    title: "Easy & Hassle-Free Booking",
    description: "Plan and book your trip quickly with a simple, user-friendly booking process."
  },
  {
    id: 2,
    title: "Transparent & Affordable Pricing",
    description: "No hidden charges—get the best value with clear pricing and competitive deals."
  },
  {
    id: 3,
    title: "Trusted Travel Partners",
    description: "We work with reliable airlines, hotels, and service providers for a safe travel experience."
  },
  {
    id: 4,
    title: "Dedicated Customer Support",
    description: "Our support team is available to assist you before, during, and after your journey."
  },
  {
    id: 5,
    title: "Customized Travel Solutions",
    description: "Choose flexible options and packages tailored to your travel needs and preferences."
  }
];

const WhyTrustedSection = () => {
  return (
    <section className="bg-[#FAFAFA] py-20 md:py-28 overflow-hidden">
      <div className="mx-auto max-w-[1400px] px-4 md:px-16">

        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <h2 className="font-hermeneus text-[#13110C] text-4xl md:text-5xl font-normal mb-3">
              Why We're Trusted
            </h2>
            <p className="text-[#666] text-base max-w-xl tracking-wide leading-9">
              Thousands of travelers choose us for our easy booking process, reliable service, and personalized travel solutions.
            </p>
          </motion.div>

          <motion.button
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="hidden lg:flex mt-6 md:mt-0 items-center gap-3 bg-white hover:bg-gray-50 text-[#13110C] font-medium py-3 px-5 rounded-[6px] transition-colors shadow-sm pr-[12px]"
          >
            Start Planning with Us
            <span className="w-12 h-12 bg-[#006BDD] rounded-[6px] flex items-center justify-center">
              <ArrowUpRight className="w-5 h-5 text-white" />
            </span>
          </motion.button>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-stretch">
          {/* Left Side - Static Features */}
          <div className="lg:w-1/2 flex flex-col justify-center">
            <div className="space-y-8">
              {features.map((feature, index) => {
                const isFirst = index === 0;
                return (
                  <motion.div
                    key={feature.id}
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
                    className="relative pl-6 group"
                  >
                    {/* Left Border Line */}
                    <div className={`absolute left-0 top-0 bottom-0 w-[3px] transition-colors duration-300 ${isFirst ? 'bg-[#006BDD]' : 'bg-[#E5E5E5] group-hover:bg-[#006BDD]'}`} />

                    <h3 className={`font-hermeneus text-xl md:text-2xl mb-2 transition-colors duration-300 ${isFirst ? 'text-[#006BDD]' : 'text-[#13110C] group-hover:text-[#006BDD]'}`}>
                      {feature.title}
                    </h3>

                    <div className="overflow-hidden">
                      <p className="text-[#666] text-base leading-relaxed max-w-lg">
                        {feature.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right Side - Image Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
            className="lg:w-1/2 relative min-h-[500px] lg:h-auto mt-10 lg:mt-0"
          >
            <div className="w-full h-full rounded-xl relative overflow-visible flex items-end justify-center pt-20 bg-gradient-to-b from-[#006BDD] to-white">
              <img
                src={travelerImage}
                alt="Happy traveler"
                className="w-[90%] md:w-[85%] h-auto object-contain z-10 -mb-[1px] lg:mr-10 xl:mr-36 scale-[120%] origin-bottom"
              />
            </div>
          </motion.div>
        </div>

        {/* Mobile Button */}
        <div className="mt-8 flex lg:hidden w-full">
          <button className="w-full flex items-center justify-between bg-white hover:bg-gray-50 text-[#13110C] font-medium py-3 px-5 rounded-[6px] transition-colors shadow-sm pr-[12px]">
            Start Planning with Us
            <span className="w-12 h-12 bg-[#006BDD] rounded-[6px] flex items-center justify-center">
              <ArrowUpRight className="w-5 h-5 text-white" />
            </span>
          </button>
        </div>

      </div>
    </section>
  );
};

export default WhyTrustedSection;
