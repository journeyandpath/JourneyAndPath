import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MoveRight, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { ModernButton } from './ui/ModernButton';
import Autoplay from "embla-carousel-autoplay";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { supabase } from '@/lib/supabase';

interface Destination {
  id: string;
  name: string;
  slug: string;
  image: string;
  price: number;
  sort_order: number;
}

interface DestinationCardProps {
  image: string;
  title: string;
  price: string;
  slug: string;
  index: number;
}

const DestinationCard: React.FC<DestinationCardProps> = ({
  image,
  title,
  price,
  slug,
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
      <div className="relative h-[340px] overflow-hidden rounded-xl m-2">
        <img src={image} alt={title} className="w-full h-full object-cover" />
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

const DestinationsSection: React.FC = () => {
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchDestinations() {
      try {
        const { data, error } = await supabase
          .from('destinations')
          .select('id, name, slug, image, price, sort_order')
          .eq('is_active', true)
          .order('sort_order', { ascending: true });

        if (error) {
          console.error('Error fetching destinations:', error);
          return;
        }

        setDestinations(data || []);
      } catch (error) {
        console.error('Error:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchDestinations();
  }, []);

  if (loading) {
    return (
      <section className="w-full bg-[#F5F5F5] px-4 md:px-16 py-[100px]">
        <div className="max-w-[1400px] mx-auto text-center">
          <p className="text-[#666]">Loading destinations...</p>
        </div>
      </section>
    );
  }

  if (destinations.length === 0) {
    return (
      <section className="w-full bg-[#F5F5F5] px-4 md:px-16 py-[100px]">
        <div className="max-w-[1400px] mx-auto text-center">
          <p className="text-[#666]">No destinations available at the moment.</p>
        </div>
      </section>
    );
  }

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
              Popular Travel Destinations
            </h2>
            <p className="text-[#666] text-base max-w-xl tracking-wide leading-9">
              Discover top domestic and international destinations with the best tour packages, flights, and hotel options.
            </p>
          </div>
          <Link to="/destinations" className="hidden lg:flex mt-6 md:mt-0 items-center gap-3 bg-white hover:bg-gray-50 text-[#13110C] font-medium py-3 px-5 rounded-[6px] transition-colors shadow-sm pr-[12px]">
            Explore More Destinations
            <span className="w-12 h-12 bg-[#006BDD] rounded-[6px] flex items-center justify-center">
              <ArrowUpRight className="w-5 h-5 text-white" />
            </span>
          </Link>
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
              {destinations.map((dest, index) => (
                <CarouselItem key={dest.id} className="pl-4 basis-full md:basis-1/2 lg:basis-1/3 xl:basis-1/4">
                  <DestinationCard
                    image={dest.image}
                    title={dest.name}
                    price={dest.price.toString()}
                    slug={dest.slug}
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
          <Link to="/destinations" className="w-full flex items-center justify-between bg-white hover:bg-gray-50 text-[#13110C] font-medium py-3 px-5 rounded-[6px] transition-colors shadow-sm pr-[12px]">
            Explore More Destinations
            <span className="w-12 h-12 bg-[#006BDD] rounded-[6px] flex items-center justify-center">
              <ArrowUpRight className="w-5 h-5 text-white" />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default DestinationsSection;
