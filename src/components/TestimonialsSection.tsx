import React from 'react';
import { motion } from 'framer-motion';
import Marquee from '@/components/ui/marquee';

const testimonials = [
  {
    quote: "Smooth booking process and excellent support throughout the trip. Everything went perfectly as planned.",
    name: "Priya Subramanian",
    location: "Coimbatore, India",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face"
  },
  {
    quote: "Great prices and comfortable hotel arrangements. Highly recommend for hassle-free travel.",
    name: "Karthik Raj",
    location: "Chennai, India",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face"
  },
  {
    quote: "Everything was well organized from booking to travel. Made our trip truly enjoyable and stress-free.",
    name: "Arun Kumar",
    location: "Madurai, India",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face"
  },
  {
    quote: "Professional service and great attention to detail. Will definitely book again for our next trip.",
    name: "Meera Krishnan",
    location: "Bangalore, India",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face"
  },
  {
    quote: "Exceptional experience from start to finish. The team went above and beyond to make our journey memorable.",
    name: "Rajesh Venkatesh",
    location: "Hyderabad, India",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face"
  }
];

const TestimonialCard = ({
  quote,
  name,
  location,
  avatar
}: {
  quote: string;
  name: string;
  location: string;
  avatar: string;
}) => (
  <div className="bg-background rounded-xl border border-border p-6 flex flex-col justify-between min-h-[200px] w-[350px] mx-3">
    <p className="text-foreground/80 text-base leading-relaxed mb-6">
      {quote}
    </p>
    <div className="flex items-center gap-3">
      <img src={avatar} alt={name} className="w-12 h-12 rounded-full object-cover" />
      <div>
        <h4 className="font-semibold text-foreground">{name}</h4>
        <p className="text-muted-foreground text-sm">{location}</p>
      </div>
    </div>
  </div>
);

const TestimonialsSection = () => {
  return (
    <section className="bg-background py-[100px] overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-4 md:px-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-center mb-12"
        >
          <h2 className="font-hermeneus text-[#13110C] text-4xl md:text-5xl font-normal mb-4">
            What Our Travelers Say
          </h2>
          <p className="text-muted-foreground">
            Hear from our happy travelers who share their experiences and journeys with us.
          </p>
        </motion.div>
      </div>

      {/* Marquee */}
      <div className="relative">
        <Marquee pauseOnHover className="[--duration:30s]">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={index} {...testimonial} />
          ))}
        </Marquee>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-background to-transparent"></div>
        <div className="pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-background to-transparent"></div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
