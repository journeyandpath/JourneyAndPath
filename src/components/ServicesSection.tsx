import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Autoplay from "embla-carousel-autoplay";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { supabase } from '@/lib/supabase';

interface Service {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  price: number;
  images: string[];
}

interface ServiceCardProps {
  service: Service;
  index: number;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
      className="group relative h-[600px] w-full rounded-xl overflow-hidden cursor-pointer"
    >
      <Link to={`/services/${service.slug}`} className="block h-full">
        {/* Background Image */}
        <img
          src={service.images?.[0] || "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800"}
          alt={service.title}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent group-hover:via-black/60 transition-colors duration-300" />

        {/* Content Container */}
        <div className="absolute inset-0 p-8 flex flex-col justify-end">

          {/* Title & Price - Always visible */}
          <div className="transform transition-transform duration-500 group-hover:-translate-y-2">
            <h3 className="text-white text-3xl font-bold mb-2">{service.title}</h3>
            <p className="text-white/90 text-sm font-medium uppercase tracking-wide">
              Starting from <span className="text-white text-lg font-semibold ml-1">₹{service.price.toLocaleString('en-IN')}</span>
            </p>
          </div>

          {/* Description & Button - Hidden initially, slides up/fades in on hover */}
          <div className="overflow-hidden max-h-0 opacity-0 group-hover:max-h-[250px] group-hover:opacity-100 transition-all duration-500 ease-in-out">
            <p className="text-white/80 text-base leading-relaxed my-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-100 line-clamp-3">
              {service.tagline}
            </p>

            <button className="w-full border border-white text-white font-normal text-lg py-3 px-6 rounded-[6px] flex items-center justify-center gap-2 hover:bg-white hover:text-black transition-all duration-300 transform translate-y-4 group-hover:translate-y-0 delay-200">
              More details
              <ArrowUpRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

const ServicesSection: React.FC = () => {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchServices() {
      setLoading(true);
      const { data, error } = await supabase
        .from('tours')
        .select('id, slug, title, tagline, price, images')
        .eq('tour_type', 'Service')
        .eq('is_active', true)
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error fetching services:', error);
      } else {
        setServices(data || []);
      }
      setLoading(false);
    }

    fetchServices();
  }, []);

  if (loading) {
    return (
      <section className="w-full bg-white px-4 md:px-16 py-[100px]">
        <div className="max-w-[1400px] mx-auto flex items-center justify-center">
          <Loader2 className="h-12 w-12 animate-spin text-primary" />
        </div>
      </section>
    );
  }

  if (services.length === 0) {
    return null; // Don't show section if no services
  }

  return (
    <section className="w-full bg-white px-4 md:px-16 py-[100px]">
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
            Our Travel Services
          </h2>
          <p className="text-[#666] text-base max-w-2xl mx-auto leading-7">
            We provide complete travel solutions including customized tour packages, affordable flight bookings, and comfortable hotel reservations—all in one place.
          </p>
        </motion.div>

        {/* Carousel */}
        <div className="relative px-4 md:px-0">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            plugins={[
              Autoplay({
                delay: 4000,
              }),
            ]}
            className="w-full"
          >
            <CarouselContent className="-ml-6">
              {services.map((service, index) => (
                <CarouselItem key={service.id} className="pl-6 basis-full md:basis-1/2 lg:basis-1/3">
                  <ServiceCard
                    service={service}
                    index={index}
                  />
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden md:flex h-12 w-12 -left-6 border-none bg-white/80 hover:bg-white shadow-md transition-all duration-300" />
            <CarouselNext className="hidden md:flex h-12 w-12 -right-6 border-none bg-white/80 hover:bg-white shadow-md transition-all duration-300" />
          </Carousel>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
