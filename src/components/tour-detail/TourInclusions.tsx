import React from 'react';
import { Check, X } from 'lucide-react';

interface TourInclusionsProps {
  included: string[];
  notIncluded: string[];
}

const TourInclusions: React.FC<TourInclusionsProps> = ({ included, notIncluded }) => {
  return (
    <section className="py-16 px-4 md:px-16 bg-[#F5F5F5]">
      <div className="max-w-[1400px] mx-auto">
        <h2 className="font-hermeneus text-3xl md:text-4xl text-[#13110C] mb-10">
          What's Included
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Included */}
          <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-green-500/20 rounded-full flex items-center justify-center">
                <Check className="w-5 h-5 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-[#13110C]">Included in Package</h3>
            </div>
            <ul className="space-y-3">
              {included.map((item, index) => (
                <li key={index} className="flex items-start gap-3 text-[#13110C]">
                  <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Not Included */}
          <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-red-500/20 rounded-full flex items-center justify-center">
                <X className="w-5 h-5 text-red-600" />
              </div>
              <h3 className="text-xl font-semibold text-[#13110C]">Not Included</h3>
            </div>
            <ul className="space-y-3">
              {notIncluded.map((item, index) => (
                <li key={index} className="flex items-start gap-3 text-[#666]">
                  <X className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TourInclusions;