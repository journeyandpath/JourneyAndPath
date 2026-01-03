import React from 'react';
import { TourPackage } from '@/data/packages';
import { FileText, CreditCard, Calendar, Shield } from 'lucide-react';

interface TourInfoProps {
  tour: TourPackage;
}

const TourInfo: React.FC<TourInfoProps> = ({ tour }) => {
  return (
    <section className="py-16 px-4 md:px-16 bg-[#F5F5F5]">
      <div className="max-w-[1400px] mx-auto">
        <h2 className="font-hermeneus text-3xl md:text-4xl text-[#13110C] mb-10">
          Important Information
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Best Time */}
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-[#006BDD]/10 rounded-xl flex items-center justify-center">
                <Calendar className="w-5 h-5 text-[#006BDD]" />
              </div>
              <h3 className="font-semibold text-[#13110C]">Best Time to Travel</h3>
            </div>
            <p className="text-[#666]">{tour.bestTime}</p>
          </div>

          {/* Visa */}
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-[#006BDD]/10 rounded-xl flex items-center justify-center">
                <FileText className="w-5 h-5 text-[#006BDD]" />
              </div>
              <h3 className="font-semibold text-[#13110C]">Visa Information</h3>
            </div>
            <p className="text-[#666]">{tour.visaInfo}</p>
          </div>

          {/* Cancellation */}
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-[#006BDD]/10 rounded-xl flex items-center justify-center">
                <Shield className="w-5 h-5 text-[#006BDD]" />
              </div>
              <h3 className="font-semibold text-[#13110C]">Cancellation Policy</h3>
            </div>
            <p className="text-[#666]">{tour.cancellationPolicy}</p>
          </div>

          {/* Payment */}
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-[#006BDD]/10 rounded-xl flex items-center justify-center">
                <CreditCard className="w-5 h-5 text-[#006BDD]" />
              </div>
              <h3 className="font-semibold text-[#13110C]">Payment Options</h3>
            </div>
            <ul className="space-y-2">
              {tour.paymentOptions.map((option, index) => (
                <li key={index} className="text-[#666] flex items-start gap-2">
                  <span className="w-1.5 h-1.5 bg-[#006BDD] rounded-full mt-2 flex-shrink-0" />
                  {option}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TourInfo;