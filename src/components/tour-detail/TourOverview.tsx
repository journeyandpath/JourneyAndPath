import React from 'react';
import { TourPackage } from '@/data/packages';
import { Sparkles, Users, Compass } from 'lucide-react';

interface TourOverviewProps {
  tour: TourPackage;
}

const TourOverview: React.FC<TourOverviewProps> = ({ tour }) => {
  return (
    <section className="py-16 px-4 md:px-16 bg-white">
      <div className="max-w-[1400px] mx-auto">
        <h2 className="font-hermeneus text-3xl md:text-4xl text-[#13110C] mb-10">
          Tour Overview
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* What Makes It Special */}
          <div className="bg-[#F5F5F5] rounded-2xl p-6">
            <div className="w-12 h-12 bg-[#006BDD]/10 rounded-xl flex items-center justify-center mb-4">
              <Sparkles className="w-6 h-6 text-[#006BDD]" />
            </div>
            <h3 className="text-xl font-semibold text-[#13110C] mb-3">
              What Makes This Special
            </h3>
            <p className="text-[#666] leading-relaxed">
              {tour.whatMakesSpecial}
            </p>
          </div>

          {/* Best For */}
          <div className="bg-[#F5F5F5] rounded-2xl p-6">
            <div className="w-12 h-12 bg-[#006BDD]/10 rounded-xl flex items-center justify-center mb-4">
              <Users className="w-6 h-6 text-[#006BDD]" />
            </div>
            <h3 className="text-xl font-semibold text-[#13110C] mb-3">
              Who Is This Best For
            </h3>
            <ul className="space-y-2">
              {tour.bestFor.map((item, index) => (
                <li key={index} className="text-[#666] flex items-start gap-2">
                  <span className="w-1.5 h-1.5 bg-[#006BDD] rounded-full mt-2 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Travel Style */}
          <div className="bg-[#F5F5F5] rounded-2xl p-6">
            <div className="w-12 h-12 bg-[#006BDD]/10 rounded-xl flex items-center justify-center mb-4">
              <Compass className="w-6 h-6 text-[#006BDD]" />
            </div>
            <h3 className="text-xl font-semibold text-[#13110C] mb-3">
              Travel Style & Pace
            </h3>
            <p className="text-[#666] leading-relaxed">
              {tour.travelStyle}
            </p>
            <div className="mt-4 inline-block bg-[#006BDD]/10 text-[#006BDD] px-4 py-2 rounded-full text-sm font-medium">
              {tour.tourType} Journey
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TourOverview;