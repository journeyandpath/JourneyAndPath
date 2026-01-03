import React, { useState } from 'react';
import { ArrowUpRight, MoveRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { ModernButton } from './ui/ModernButton';

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    lookingFor: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <section className="w-full py-10 px-4 md:px-16 md:py-[100px]">
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <h2 className="font-hermeneus text-[#13110C] text-4xl md:text-5xl font-normal mb-4">
            Contact Us
          </h2>
          <p className="text-[#666] text-base max-w-2xl mx-auto leading-7">
            Have questions or need a customized travel plan? Our dedicated team is here to help you every step of the way.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left Side - Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="space-y-8"
          >
            {/* Company Address */}
            <div>
              <p className="text-muted-foreground text-sm mb-1">Company Address</p>
              <p className="text-foreground font-medium">Al Journey and Path, Vadapalani, Chennai</p>
            </div>

            {/* Contact Email */}
            <div>
              <p className="text-muted-foreground text-sm mb-1">Contact me</p>
              <p className="text-foreground font-medium">enquiry@aljourneypath.com</p>
            </div>

            {/* Mobile Number */}
            <div>
              <p className="text-muted-foreground text-sm mb-1">Mobile Number</p>
              <p className="text-foreground font-medium">+91 9034723489</p>
            </div>

            {/* Description */}
            <p className="text-foreground leading-relaxed">
              Contact us if you're looking for a trusted team that ensures a smooth, reliable, and peaceful Umrah journey.
            </p>

            {/* Social Links */}
            <div className="space-y-4">
              {/* Facebook */}
              <a href="#" className="flex items-center gap-4 p-3 bg-muted/50 rounded-xl hover:bg-muted transition-colors group">
                <div className="w-12 h-12 bg-[#1877F2] rounded-xl flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </div>
                <div className="flex-1">
                  <p className="text-muted-foreground text-sm">Facebook</p>
                  <p className="text-foreground font-medium">Al Journey and Path</p>
                </div>
                <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-foreground transition-colors" />
              </a>

              {/* Twitter/X */}
              <a href="#" className="flex items-center gap-4 p-3 bg-muted/50 rounded-xl hover:bg-muted transition-colors group">
                <div className="w-12 h-12 bg-foreground rounded-xl flex items-center justify-center">
                  <svg className="w-5 h-5 text-background" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </div>
                <div className="flex-1">
                  <p className="text-muted-foreground text-sm">Twitter</p>
                  <p className="text-foreground font-medium">Al Journey and Path</p>
                </div>
                <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-foreground transition-colors" />
              </a>
            </div>
          </motion.div>

          {/* Right Side - Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="rounded-2xl p-6 md:p-8 bg-secondary"
          >
            <h3 className="font-hermeneus text-xl md:text-2xl mb-6">Let's get in touch</h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-4 bg-white rounded-xl text-foreground placeholder:text-muted-foreground border-none"
              />

              <input
                type="tel"
                name="mobile"
                placeholder="Mobile Number"
                value={formData.mobile}
                onChange={handleChange}
                className="w-full px-4 py-4 bg-white rounded-xl text-foreground placeholder:text-muted-foreground border-none"
              />

              <input
                type="text"
                name="lookingFor"
                placeholder="Looking For?"
                value={formData.lookingFor}
                onChange={handleChange}
                className="w-full px-4 py-4 bg-white rounded-xl text-foreground placeholder:text-muted-foreground border-none"
              />

              <textarea
                name="message"
                placeholder="Message if any...."
                value={formData.message}
                onChange={handleChange}
                rows={4}
                className="w-full px-4 py-4 bg-white rounded-xl text-foreground placeholder:text-muted-foreground border-none"
              />

              <ModernButton
                type="submit"
                variant="black"
                className="w-full"
                icon={MoveRight}
              >
                Send Enquiry
              </ModernButton>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
