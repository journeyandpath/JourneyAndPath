import React from 'react';
import { TourPackage } from '@/data/packages';
import { Star, Award, Shield, Clock, Users } from 'lucide-react';
import Marquee from '@/components/ui/marquee';

interface TourReviewsProps {
  tour: TourPackage;
}

const TourReviews: React.FC<TourReviewsProps> = ({ tour }) => {
  const trustIcons: Record<string, React.ReactNode> = {
    'IATA Certified': <Award className="w-5 h-5" />,
    'Ministry of Hajj Approved': <Shield className="w-5 h-5" />,
    'Dubai Tourism Partner': <Award className="w-5 h-5" />,
    'Ramadan Umrah Specialists': <Star className="w-5 h-5" />,
  };

  return (
    <section className="py-16 px-4 md:px-16 bg-[#FAFAFA]">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-10">
          <div>
            <h2 className="font-hermeneus text-3xl md:text-4xl text-[#13110C] mb-2">
              What Travelers Say
            </h2>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${i < Math.floor(tour.rating) ? 'fill-[#FFC300] text-[#FFC300]' : 'text-[#E5E5E5]'}`}
                  />
                ))}
              </div>
              <span className="text-[#13110C] font-semibold">{tour.rating}</span>
              <span className="text-[#666]">({tour.reviewCount} reviews)</span>
            </div>
          </div>
        </div>

        {/* Reviews Marquee */}
        <div className="relative mb-12">
          <Marquee pauseOnHover className="[--duration:30s]">
            {tour.reviews.map((review, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 w-[350px] mx-3 min-h-[220px] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${i < review.rating ? 'fill-[#FFC300] text-[#FFC300]' : 'text-[#E5E5E5]'}`}
                      />
                    ))}
                  </div>
                  <p className="text-[#666] leading-relaxed mb-6">
                    "{review.comment}"
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <img
                    src={review.avatar}
                    alt={review.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-semibold text-[#13110C] text-sm">{review.name}</p>
                    <p className="text-[#666] text-xs">{review.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </Marquee>
          <div className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-[#FAFAFA] to-transparent"></div>
          <div className="pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-[#FAFAFA] to-transparent"></div>
        </div>

        {/* Trust Signals */}
        <div className="bg-white rounded-2xl p-6 md:p-8 border border-gray-100 shadow-sm py-32">
          <h3 className="text-xl font-semibold text-[#13110C] mb-6 text-center">
            Why Trust Us
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
            {tour.trustSignals.map((signal, index) => (
              <div
                key={index}
                className="flex flex-col items-center text-center p-4 py-10 bg-[#F5F5F5] rounded-xl"
              >
                <div className="w-12 h-12 bg-[#006BDD]/10 rounded-full flex items-center justify-center mb-3">
                  {trustIcons[signal] || (
                    signal.includes('Years') ? <Clock className="w-5 h-5 text-[#006BDD]" /> :
                      signal.includes('Happy') ? <Users className="w-5 h-5 text-[#006BDD]" /> :
                        <Award className="w-5 h-5 text-[#006BDD]" />
                  )}
                </div>
                <span className="text-[#13110C] font-medium text-sm">{signal}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TourReviews;