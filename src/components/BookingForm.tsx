import React, { useState } from 'react';
import BookingTabs from './BookingTabs';
import PackageTypeSelector from './PackageTypeSelector';
import EnquiryInputs from './EnquiryInputs';
const BookingForm: React.FC = () => {
  const [activeTab, setActiveTab] = useState('umrah');
  const [packageType, setPackageType] = useState('economy');
  const [fromLocation, setFromLocation] = useState('Chennai, India');
  const [destination, setDestination] = useState('Mecca & Medina');
  const [travelers, setTravelers] = useState('2');
  const [date, setDate] = useState('2025-12-26');

  const handleSubmit = () => {
    const tabLabel = activeTab === 'umrah' ? 'Umrah Package' : 'Tour Package';
    const message = `Hello! I would like to enquire about ${tabLabel}.\n\nDetails:\n- Package Type: ${packageType}\n- From: ${fromLocation}\n- Destination: ${destination}\n- Travelers: ${travelers}\n- Preferred Date: ${date}`;
    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };
  return <section className="flex w-full max-w-[1235px] flex-col items-start z-10 mt-4 md:mt-0 mb-6 md:mb-0 px-0 mx-auto">
    <BookingTabs activeTab={activeTab} onTabChange={setActiveTab} />

    <form onSubmit={e => {
      e.preventDefault();
      handleSubmit();
    }} className="flex flex-col items-start gap-4 md:gap-7 self-stretch bg-white px-4 sm:px-6 md:px-9 py-5 md:py-5 rounded-b-xl md:rounded-tr-xl md:rounded-tl-none">
      <PackageTypeSelector
        selectedType={packageType}
        onTypeChange={setPackageType}
        activeTab={activeTab}
      />

      <EnquiryInputs
        fromLocation={fromLocation}
        destination={destination}
        travelers={travelers}
        date={date}
        onFromChange={setFromLocation}
        onDestinationChange={setDestination}
        onTravelersChange={setTravelers}
        onDateChange={setDate}
        onSubmit={handleSubmit}
        activeTab={activeTab}
      />
    </form>
  </section>;
};
export default BookingForm;