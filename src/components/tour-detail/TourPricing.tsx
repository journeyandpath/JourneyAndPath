import React from 'react';
import { TourPackage } from '@/data/packages';
import { Info, Plus } from 'lucide-react';

interface TourPricingProps {
  tour: TourPackage;
}

const TourPricing: React.FC<TourPricingProps> = ({ tour }) => {
  return (
    <section className="py-16 px-4 md:px-16 bg-white">
      <div className="max-w-[1400px] mx-auto">
        <h2 className="font-hermeneus text-3xl md:text-4xl text-[#13110C] mb-10">
          Pricing & Packages
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Price Explanation */}
          <div className="space-y-6">
            <div className="bg-[#006BDD]/10 border border-[#006BDD]/30 rounded-2xl p-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-[#006BDD] rounded-full flex items-center justify-center flex-shrink-0">
                  <Info className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-[#13110C] mb-2">
                    Starting from ₹{parseInt(tour.price).toLocaleString()}/person
                  </h3>
                  <p className="text-[#666] leading-relaxed">
                    {tour.priceExplanation}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-[#F5F5F5] rounded-2xl p-6">
              <h4 className="font-semibold text-[#13110C] mb-4">What Affects Pricing?</h4>
              <ul className="space-y-3">
                {tour.priceFactors.map((factor, index) => (
                  <li key={index} className="text-[#666] flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#006BDD] rounded-full mt-2 flex-shrink-0" />
                    {factor}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Add-ons */}
          <div className="bg-[#F5F5F5] rounded-2xl p-6">
            <h3 className="text-xl font-semibold text-[#13110C] mb-6 flex items-center gap-2">
              <Plus className="w-5 h-5" />
              Optional Add-ons
            </h3>
            <div className="space-y-4">
              {tour.addOns.map((addon, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between bg-white rounded-xl p-4 shadow-sm"
                >
                  <span className="text-[#13110C]">{addon.name}</span>
                  <span className="font-semibold text-[#006BDD]">{addon.price}</span>
                </div>
              ))}
            </div>
            <p className="text-sm text-[#666] mt-4">
              * Add-ons can be selected during booking or discussed with our travel expert.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TourPricing;