import React from 'react';
import { TourPackage } from '@/data/packages';
import { Clock, Calendar, Users, Star, ArrowRight, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header';

interface TourHeroProps {
  tour: TourPackage;
}

const TourHero: React.FC<TourHeroProps> = ({ tour }) => {
  const handleBookNow = () => {
    const message = `Hi! I'm interested in booking the ${tour.title}. Please share more details.`;
    window.open(`https://wa.me/919876543210?text=${encodeURIComponent(message)}`, '_blank');
  };

  const handleCustomize = () => {
    const message = `Hi! I'd like to customize the ${tour.title} package. Can we discuss my requirements?`;
    window.open(`https://wa.me/919876543210?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <section className="relative bg-[#FAFAFA]">
      {/* Header Overlay */}
      <div className="absolute top-0 left-0 w-full z-50 p-6">
        <Header />
      </div>

      {/* Cover Image Section */}
      <div className="relative w-full h-[90vh] md:h-[90vh]">
        <img
          src={tour.image}
          alt={tour.title}
          className={`w-full h-full object-cover ${tour.hasOrangeBackground ? 'object-contain bg-[#FCCB73]' : ''}`}
        />
        <div className="absolute top-0 left-0 w-full h-40 bg-gradient-to-b from-black/90 to-transparent" />
        {/* Subtle gradient at bottom of image only for transition */}
        <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-[black]/10 to-transparent" />
      </div>

      {/* Content Section */}
      <div className="relative -mt-60 px-4 md:px-16 pb-12">
        <div className="max-w-[1400px] mx-auto bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100">

          {/* Header Grid: Badges & Title Left, Price Right (Desktop) */}
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8 mb-8">

            {/* Left Column: Badges, Title, Tagline */}
            <div className="flex-1">
              {/* Badges */}
              <div className="flex flex-wrap gap-3 mb-6">
                <span className="bg-[#006BDD]/10 text-[#006BDD] px-4 py-1.5 rounded-full text-sm font-medium flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  {tour.duration}
                </span>
                <span className="bg-[#F5F5F5] text-[#666] px-4 py-1.5 rounded-full text-sm font-medium flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  {tour.bestTime}
                </span>
                <span className="bg-[#F5F5F5] text-[#666] px-4 py-1.5 rounded-full text-sm font-medium flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  {tour.groupSize}
                </span>
                <span className="bg-[#006BDD] text-white px-4 py-1.5 rounded-full text-sm font-medium flex items-center gap-2">
                  <Star className="w-4 h-4 fill-current" />
                  {tour.rating} ({tour.reviewCount} reviews)
                </span>
              </div>

              <h1 className="font-hermeneus text-3xl md:text-5xl text-[#13110C] mb-3 leading-tight">
                {tour.title}
              </h1>
              <p className="text-xl text-[#006BDD] font-medium mb-6">
                {tour.tagline}
              </p>

              <div className="prose prose-lg text-[#666]">
                <p>{tour.description}</p>
              </div>
            </div>

            {/* Right Column (Desktop): Pricing Card */}
            <div className="lg:w-[400px] bg-[#F5F5F5] rounded-2xl p-6 lg:sticky lg:top-24">
              <div className="mb-6">
                <p className="text-[#666] text-sm mb-1">Starting from</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl md:text-4xl font-bold text-[#13110C]">
                    ₹{parseInt(tour.price).toLocaleString()}
                  </span>
                  <span className="text-lg font-normal text-[#666]">/person</span>
                </div>
              </div>

              <div className="flex flex-col gap-4">
                <Button
                  onClick={handleBookNow}
                  className="w-full bg-[#006BDD] hover:bg-[#0055B3] text-white font-medium py-7 rounded-[6px] text-lg"
                >
                  Book Now
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
                <Button
                  onClick={handleCustomize}
                  variant="outline"
                  className="w-full border border-[#13110C] text-[#13110C] hover:bg-[#13110C] hover:text-white font-medium py-7 rounded-[6px] text-lg"
                >
                  <Phone className="w-5 h-5 mr-2" />
                  Customize Trip
                </Button>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default TourHero;
