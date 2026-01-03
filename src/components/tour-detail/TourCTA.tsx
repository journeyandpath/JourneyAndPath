import React from 'react';
import { TourPackage } from '@/data/packages';
import { ArrowRight, Phone, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface TourCTAProps {
  tour: TourPackage;
}

const TourCTA: React.FC<TourCTAProps> = ({ tour }) => {
  const handleBookNow = () => {
    const message = `Hi! I want to book the ${tour.title} package starting at ₹${parseInt(tour.price).toLocaleString()}. Please help me proceed.`;
    window.open(`https://wa.me/919876543210?text=${encodeURIComponent(message)}`, '_blank');
  };

  const handleTalkToExpert = () => {
    const message = `Hi! I have some questions about the ${tour.title} package. Can we discuss?`;
    window.open(`https://wa.me/919876543210?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <section className="py-20 px-4 md:px-16 bg-[#13110C]">
      <div className="max-w-[1400px] mx-auto text-center">
        <div className="inline-flex items-center gap-2 bg-[#006BDD]/20 text-[#006BDD] px-4 py-2 rounded-full text-sm font-medium mb-6">
          <Clock className="w-4 h-4" />
          Limited slots available – Book early!
        </div>

        <h2 className="font-hermeneus text-3xl md:text-5xl text-white mb-4">
          Ready to Begin Your Journey?
        </h2>
        <p className="text-white/70 text-lg max-w-2xl mx-auto mb-8">
          Don't miss this opportunity to experience {tour.title}.
          Our travel experts are ready to help you plan the perfect trip.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            onClick={handleBookNow}
            className="bg-[#006BDD] hover:bg-[#0055B3] text-white font-semibold px-10 py-7 rounded-[6px] text-lg"
          >
            Book Now – ₹{parseInt(tour.price).toLocaleString()}
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
          <Button
            onClick={handleTalkToExpert}
            variant="outline"
            className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-[#13110C] font-semibold px-10 py-7 rounded-[6px] text-lg"
          >
            <Phone className="w-5 h-5 mr-2" />
            Talk to Expert
          </Button>
        </div>

        <p className="text-white/50 text-sm mt-8">
          ✓ Free cancellation up to 30 days before travel &nbsp;•&nbsp; ✓ No hidden charges &nbsp;•&nbsp; ✓ 24/7 support
        </p>
      </div>
    </section>
  );
};

export default TourCTA;
