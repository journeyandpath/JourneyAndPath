import React from 'react';
import { MoveRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ModernButton } from './ui/ModernButton';
import { packages } from '@/data/packages';
import Autoplay from "embla-carousel-autoplay";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";

interface PackageCardProps {
  slug: string;
  image: string;
  title: string;
  price: string;
  hasOrangeBackground?: boolean;
  index: number;
}

const PackageCard: React.FC<PackageCardProps> = ({
  slug,
  image,
  title,
  price,
  hasOrangeBackground,
  index
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
      className="bg-white rounded-xl overflow-hidden shadow-sm h-full"
    >
      <div className={`relative h-[340px] overflow-hidden rounded-xl m-2 ${hasOrangeBackground ? 'bg-[#FCCB73]' : ''}`}>
        <img src={image} alt={title} className={`w-full h-full ${hasOrangeBackground ? 'object-contain' : 'object-cover'}`} />
      </div>
      <div className="p-4 pt-2">
        <h3 className="text-[#13110C] text-xl font-medium mb-1">{title}</h3>
        <p className="text-[#666] text-sm mb-4">Starting from : ₹{price}/person</p>
        <ModernButton
          asChild
          variant="black"
          size="sm"
          className="w-full"
        >
          <Link to={`/packages/${slug}`}>
            View Details
          </Link>
        </ModernButton>
      </div>
    </motion.div>
  );
};

const PackagesSection: React.FC = () => {
  return (
    <section className="w-full bg-[#F5F5F5] px-4 md:px-16 py-[100px]">
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="flex flex-col md:flex-row md:items-start md:justify-between mb-12"
        >
          <div>
            <h2 className="font-hermeneus text-[#13110C] text-4xl md:text-5xl font-normal mb-3">
              Find the Right Umrah for You
            </h2>
            <p className="text-[#666] text-base">
              Flexible Umrah packages tailored to your budget, travel dates, and comfort level.
            </p>
          </div>
          <ModernButton className="hidden lg:flex" variant="black" size="sm" icon={ArrowUpRight}>
            Explore Umrah Packages
          </ModernButton>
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
                delay: 5000,
              }),
            ]}
            className="w-full"
          >
            <CarouselContent className="-ml-4">
              {packages.map((pkg, index) => (
                <CarouselItem key={index} className="pl-4 basis-full md:basis-1/2 lg:basis-1/3 xl:basis-1/4">
                  <PackageCard
                    slug={pkg.slug}
                    image={pkg.image}
                    title={pkg.title}
                    price={pkg.price}
                    hasOrangeBackground={pkg.hasOrangeBackground}
                    index={index}
                  />
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden md:flex h-12 w-12 -left-6 border-none bg-white/80 hover:bg-white shadow-md transition-all duration-300" />
            <CarouselNext className="hidden md:flex h-12 w-12 -right-6 border-none bg-white/80 hover:bg-white shadow-md transition-all duration-300" />
          </Carousel>
        </div>

        {/* Mobile Button */}
        <div className="mt-8 flex lg:hidden w-full">
          <ModernButton className="w-full" variant="black" size="sm" icon={ArrowUpRight}>
            Explore Umrah Packages
          </ModernButton>
        </div>
      </div>
    </section>
  );
};

export default PackagesSection;
