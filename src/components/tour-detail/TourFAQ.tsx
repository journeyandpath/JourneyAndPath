import React from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { HelpCircle } from 'lucide-react';

interface TourFAQProps {
  faqs: { question: string; answer: string }[];
}

const TourFAQ: React.FC<TourFAQProps> = ({ faqs }) => {
  return (
    <section className="py-16 px-4 md:px-16 bg-white">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex items-center gap-4 mb-10">
          <div className="w-12 h-12 bg-[#006BDD]/10 rounded-xl flex items-center justify-center">
            <HelpCircle className="w-6 h-6 text-[#006BDD]" />
          </div>
          <h2 className="font-hermeneus text-3xl md:text-4xl text-[#13110C]">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="max-w-3xl">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`faq-${index}`}
                className="bg-[#F5F5F5] rounded-2xl border-none px-6"
              >
                <AccordionTrigger className="hover:no-underline py-5 text-left">
                  <span className="font-semibold text-[#13110C] pr-4">{faq.question}</span>
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-[#666] leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default TourFAQ;