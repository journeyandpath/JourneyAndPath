import React from 'react';
import { Ticket, BedDouble, Luggage, Plane, Map, Heart, Wallet, Sun, Mountain, MoonStar, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import Autoplay from "embla-carousel-autoplay";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import flightCustom from '@/assets/premium/flight_custom.png';

// Direct URLs used for consistency and reliability
const umrahImg = "https://images.unsplash.com/photo-1710695198971-3abdf7fcc82e?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fG1la2thaHxlbnwwfHwwfHx8MA%3D%3D";
const flightsImg = flightCustom;
const tourImg = "https://images.unsplash.com/photo-1444084316824-dc26d6657664?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
const honeymoonImg = "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=1000&auto=format&fit=crop";
const budgetImg = "https://images.unsplash.com/photo-1526772662000-3f88f10405ff?q=80&w=1000&auto=format&fit=crop";
const summerImg = "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=1000&auto=format&fit=crop";
const ladakhImg = "https://images.unsplash.com/photo-1619837374214-f5b9eb80876d?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

interface ServiceCardProps {
  image: string;
  title: string;
  price: string;
  description: string;
  index: number;
}

const ServiceCard: React.FC<ServiceCardProps> = ({
  image,
  title,
  price,
  description,
  index
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
      className="group relative h-[600px] w-full rounded-xl overflow-hidden cursor-pointer"
    >
      {/* Background Image */}
      <img
        src={image}
        alt={title}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
      />

      {/* Gradient Overlay - Stronger at bottom for text readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent group-hover:via-black/60 transition-colors duration-300" />

      {/* Content Container */}
      <div className="absolute inset-0 p-8 flex flex-col justify-end">

        {/* Title & Price - Always visible */}
        <div className="transform transition-transform duration-500 group-hover:-translate-y-2">
          <h3 className="text-white text-3xl font-bold mb-2">{title}</h3>
          <p className="text-white/90 text-sm font-medium uppercase tracking-wide">Starting from <span className="text-white text-lg font-semibold ml-1">{price}</span></p>
        </div>

        {/* Description & Button - Hidden initially, slides up/fades in on hover */}
        <div className="overflow-hidden max-h-0 opacity-0 group-hover:max-h-[250px] group-hover:opacity-100 transition-all duration-500 ease-in-out">
          <p className="text-white/80 text-base leading-relaxed my-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-100 line-clamp-3">
            {description}
          </p>

          <button className="w-full border border-white text-white font-normal text-lg py-3 px-6 rounded-[6px] flex items-center justify-center gap-2 hover:bg-white hover:text-black transition-all duration-300 transform translate-y-4 group-hover:translate-y-0 delay-200">
            More details
            <ArrowUpRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

const ServicesSection: React.FC = () => {
  const services = [
    {
      image: umrahImg,
      title: 'Umrah Services',
      price: '₹15,000',
      description: 'Comprehensive Umrah packages including full visa processing, direct flights, and premium hotels close to Haram for a spiritual journey.'
    },
    {
      image: flightsImg,
      title: 'Flight Booking',
      price: '₹3,500',
      description: 'Get the best deals on domestic and international flights. We ensure seamless booking experiences with 24/7 support.'
    },
    {
      image: tourImg,
      title: 'Tour Packages',
      price: '₹25,000',
      description: 'Explore the world with our curated tour packages tailored for families, groups, and solo travelers including visa and transfers.'
    },
    {
      image: honeymoonImg,
      title: 'Honeymoon Packages',
      price: '₹45,000',
      description: 'Romantic getaways to exotic locations like Maldives and Bali, designed to create unforgettable memories for couples.'
    },
    {
      image: budgetImg,
      title: 'Budget Trips',
      price: '₹8,000',
      description: 'Experience the joy of travel without breaking the bank. Affordable backpacking options and group tours for smart travelers.'
    },
    {
      image: summerImg,
      title: 'Summer Vacation',
      price: '₹12,000',
      description: 'Beat the heat with our cool summer destinations in mountains and beaches. Perfect for family bonding and relaxation.'
    },
    {
      image: ladakhImg,
      title: 'Ladakh Trip',
      price: '₹18,500',
      description: 'Adventure awaits in the land of high passes. Experience the rugged beauty of Ladakh with bike rentals and camping.'
    }
  ];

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
                <CarouselItem key={index} className="pl-6 basis-full md:basis-1/2 lg:basis-1/3">
                  <ServiceCard
                    key={index}
                    image={service.image}
                    title={service.title}
                    price={service.price}
                    description={service.description}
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
