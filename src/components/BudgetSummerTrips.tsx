import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import manaliBg from '@/assets/manali-bg.png';
import thailandBg from '@/assets/thailand-bg.png';
import goaBg from '@/assets/goa-bg.png';
import rishikeshBg from '@/assets/rishikesh-bg.png';
import meghalayaBg from '@/assets/meghalaya-bg.png';

interface TripCardProps {
    image: string;
    title: string;
    price: string;
    description: string;
    className?: string; // For bento grid spanning
    index: number;
}

const TripCard: React.FC<TripCardProps> = ({
    image,
    title,
    price,
    description,
    className = "",
    index
}) => {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4, delay: index * 0.1, ease: "easeOut" }}
            className={`group relative rounded-xl overflow-hidden cursor-pointer h-[350px] md:h-auto ${className}`}
        >
            {/* Background Image */}
            <img
                src={image}
                alt={title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent group-hover:via-black/50 transition-colors duration-300" />

            {/* Content Container */}
            <div className="absolute inset-0 p-6 flex flex-col justify-end">

                {/* Title & Price */}
                <div className="transform transition-transform duration-500 group-hover:-translate-y-2">
                    <h3 className="text-white text-2xl md:text-3xl font-bold mb-2">{title}</h3>
                    <p className="text-white/90 text-sm font-medium uppercase tracking-wide">Starting from <span className="text-white text-lg font-semibold ml-1">{price}</span></p>
                </div>

                {/* Button - Hidden initially */}
                <div className="overflow-hidden max-h-0 opacity-0 group-hover:max-h-[100px] group-hover:opacity-100 transition-all duration-500 ease-in-out">
                    <button className="w-full md:w-auto mt-6 border border-white text-white font-normal text-sm md:text-base py-2 px-6 rounded-[6px] flex items-center justify-center gap-2 hover:bg-white hover:text-black transition-all duration-300 transform translate-y-4 group-hover:translate-y-0 delay-200">
                        View Deal
                        <ArrowUpRight className="w-4 h-4" />
                    </button>
                </div>
            </div>
        </motion.div>
    );
};

const BudgetSummerTrips: React.FC = () => {
    const trips = [
        {
            image: manaliBg,
            title: 'Manali & Kasol',
            price: '₹5,999',
            description: 'The classic Himachal backpacker route. Experience cafes, trekking, and the serene Parvati Valley.',
            className: 'md:col-span-2 md:row-span-2 h-[500px]' // Large item
        },
        {
            image: thailandBg,
            title: 'Thailand Escapes',
            price: '₹22,000',
            description: 'Budget-friendly international trip. Beaches, street food, and islands awaiting your arrival.',
            className: 'md:col-span-1 md:row-span-1'
        },
        {
            image: goaBg,
            title: 'Goa Party Trip',
            price: '₹9,500',
            description: 'Sun, sand, and nightlife. The ultimate youth destination for a quick getaway.',
            className: 'md:col-span-1 md:row-span-1'
        },
        {
            image: rishikeshBg,
            title: 'Rishikesh Rafting',
            price: '₹3,500',
            description: 'Adventure weekend with river rafting, camping, and bonfire nights by the Ganges.',
            className: 'md:col-span-1 md:row-span-1'
        },
        {
            image: meghalayaBg,
            title: 'Meghalaya',
            price: '₹12,000',
            description: 'Explore the abode of clouds. Living root bridges and cleanest villages.',
            className: 'md:col-span-1 md:row-span-1'
        }
    ];

    return (
        <section className="w-full bg-[#f8f9fa] px-4 md:px-16 py-[100px]">
            <div className="max-w-[1400px] mx-auto">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6"
                >
                    <div className="max-w-2xl">
                        <h2 className="font-hermeneus text-[#13110C] text-4xl md:text-5xl font-normal mb-4">
                            Budget Summer Trips
                        </h2>
                        <p className="text-[#666] text-base leading-7">
                            Curated pocket-friendly destinations for the perfect summer escape. Adventure, chill, or party—take your pick without burning a hole in your pocket.
                        </p>
                    </div>
                    {/* Desktop Button - Updated Style */}
                    <button className="hidden md:flex items-center gap-3 bg-white hover:bg-gray-50 text-[#13110C] font-medium py-3 px-5 rounded-[6px] transition-colors shadow-sm pr-[12px]">
                        View All Offers
                        <span className="w-12 h-12 bg-[#006BDD] rounded-[6px] flex items-center justify-center">
                            <ArrowUpRight className="w-5 h-5 text-white" />
                        </span>
                    </button>
                </motion.div>

                {/* Bento Grid Layout */}
                <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-6 h-auto md:h-[600px]">
                    {trips.map((trip, index) => (
                        <TripCard
                            key={index}
                            image={trip.image}
                            title={trip.title}
                            price={trip.price}
                            description={trip.description}
                            className={trip.className}
                            index={index}
                        />
                    ))}
                </div>

                {/* Mobile Button - Updated Style */}
                <div className="mt-8 flex md:hidden w-full">
                    <button className="w-full flex items-center justify-between bg-white hover:bg-gray-50 text-[#13110C] font-medium py-3 px-5 rounded-[6px] transition-colors shadow-sm pr-[12px]">
                        View All Offers
                        <span className="w-12 h-12 bg-[#006BDD] rounded-[6px] flex items-center justify-center">
                            <ArrowUpRight className="w-5 h-5 text-white" />
                        </span>
                    </button>
                </div>
            </div>
        </section>
    );
};

export default BudgetSummerTrips;
