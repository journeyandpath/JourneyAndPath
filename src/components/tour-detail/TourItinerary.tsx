import React from 'react';
import { ItineraryDay } from '@/data/packages';
import { MapPin, Utensils, Hotel } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

interface TourItineraryProps {
  itinerary: ItineraryDay[];
}

const TourItinerary: React.FC<TourItineraryProps> = ({ itinerary }) => {
  return (
    <section className="py-16 px-4 md:px-16 bg-[#FAFAFA]">
      <div className="max-w-[1400px] mx-auto">
        <h2 className="font-hermeneus text-3xl md:text-4xl text-[#13110C] mb-4">
          Day-wise Itinerary
        </h2>
        <p className="text-[#666] mb-10 max-w-2xl">
          A detailed breakdown of your journey, day by day. Each day is carefully planned to maximize your experience.
        </p>

        <Accordion type="single" collapsible className="space-y-4">
          {itinerary.map((day, index) => (
            <AccordionItem
              key={index}
              value={`day-${day.day}`}
              className="bg-white rounded-2xl border-none px-6 shadow-sm"
            >
              <AccordionTrigger className="hover:no-underline py-6">
                <div className="flex items-center gap-4 text-left">
                  <div className="w-14 h-14 bg-[#006BDD] rounded-xl flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold text-lg">D{day.day}</span>
                  </div>
                  <div>
                    <h3 className="text-lg md:text-xl font-semibold text-[#13110C]">
                      Day {day.day}: {day.title}
                    </h3>
                    <p className="text-[#666] text-sm mt-1">
                      {day.activities.length} activities • {day.meals.length} meal{day.meals.length !== 1 ? 's' : ''} included
                    </p>
                  </div>
                </div>
              </AccordionTrigger>
              <AccordionContent className="pb-6">
                <div className="pl-[82px] space-y-6">
                  {/* Activities */}
                  <div>
                    <h4 className="font-semibold text-[#13110C] flex items-center gap-2 mb-3">
                      <MapPin className="w-5 h-5 text-[#006BDD]" />
                      Activities
                    </h4>
                    <ul className="space-y-2">
                      {day.activities.map((activity, idx) => (
                        <li key={idx} className="text-[#666] flex items-start gap-2">
                          <span className="w-1.5 h-1.5 bg-[#006BDD] rounded-full mt-2 flex-shrink-0" />
                          {activity}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Meals */}
                  <div>
                    <h4 className="font-semibold text-[#13110C] flex items-center gap-2 mb-3">
                      <Utensils className="w-5 h-5 text-[#006BDD]" />
                      Meals Included
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {day.meals.map((meal, idx) => (
                        <span
                          key={idx}
                          className="bg-[#006BDD]/10 text-[#006BDD] px-4 py-1.5 rounded-full text-sm font-medium"
                        >
                          {meal}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Stay */}
                  {day.stay && (
                    <div>
                      <h4 className="font-semibold text-[#13110C] flex items-center gap-2 mb-3">
                        <Hotel className="w-5 h-5 text-[#006BDD]" />
                        Accommodation
                      </h4>
                      <p className="text-[#666]">{day.stay}</p>
                    </div>
                  )}
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default TourItinerary;