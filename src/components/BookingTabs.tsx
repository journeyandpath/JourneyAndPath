import React from 'react';

interface BookingTabsProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const BookingTabs: React.FC<BookingTabsProps> = ({ activeTab, onTabChange }) => {
  const tabs = [
    {
      id: 'umrah',
      label: 'Umrah Enquiry',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M2 17L12 22L22 17" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M2 12L12 17L22 12" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    },
    {
      id: 'tours',
      label: 'Tour Packages',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M13 8C13 5.24 10.54 3 7.5 3C4.46 3 2 5.24 2 8H4L5 7L6 8H10" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M13 7.14002C14.0126 6.39137 15.2407 5.99135 16.5 6.00002C19.54 6.00002 22 8.24002 22 11H19L18 10L17 11H14" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M5.89 9.70997C3.74 11.86 3.59 15.18 5.54 17.14L9.78 12.89L10.48 12.19L11.19 11.48L13.31 9.35997C11.36 7.39997 8.04 7.55997 5.89 9.70997Z" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M11 15.5C11.5 18 10.83 20 10 22H14C16 16.5 13.5 10 13 8" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    }
  ];

  return (
    <div className="flex items-start max-md:w-full">
      {tabs.map((tab, index) => (
        <button
          key={tab.id}
          onClick={() => onTabChange(tab.id)}
          className={`flex justify-center items-center gap-1 sm:gap-2.5 px-1 sm:px-6 py-6 sm:py-4 transition-colors ${activeTab === tab.id
            ? 'bg-[#006BDD]'
            : 'bg-white hover:bg-gray-50'
            } ${index === 0
              ? 'rounded-tl-xl'
              : index === tabs.length - 1
                ? 'rounded-tr-xl md:rounded-tr-xl'
                : ''
            } flex-1 md:flex-none`}
        >
          <div className={`hidden md:block ${activeTab === tab.id ? '[&_path]:stroke-white' : ''}`}>{tab.icon}</div>
          <span className={`text-center text-sm sm:text-base font-normal leading-tight ${activeTab === tab.id ? 'text-white' : 'text-black'}`}>
            {tab.label}
          </span>
        </button>
      ))}
    </div>
  );
};

export default BookingTabs;
