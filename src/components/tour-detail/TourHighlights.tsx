import React from 'react';
import { Check } from 'lucide-react';

interface TourHighlightsProps {
  highlights: string[];
}

const TourHighlights: React.FC<TourHighlightsProps> = ({ highlights }) => {
  return (
    <section className="py-16 px-4 md:px-16 bg-[#F5F5F5]">
      <div className="max-w-[1400px] mx-auto">
        <h2 className="font-hermeneus text-3xl md:text-4xl text-[#13110C] mb-10">
          Key Highlights
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {highlights.map((highlight, index) => (
            <div
              key={index}
              className="flex items-start gap-4 bg-white rounded-xl p-5 shadow-sm"
            >
              <div className="w-8 h-8 bg-[#006BDD] rounded-full flex items-center justify-center flex-shrink-0">
                <Check className="w-5 h-5 text-white" />
              </div>
              <p className="text-[#13110C] text-lg">{highlight}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TourHighlights;