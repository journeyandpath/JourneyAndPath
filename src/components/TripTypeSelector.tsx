import React from 'react';

interface TripTypeSelectorProps {
  selectedType: string;
  onTypeChange: (type: string) => void;
}

const TripTypeSelector: React.FC<TripTypeSelectorProps> = ({ selectedType, onTypeChange }) => {
  const tripTypes = [
    { id: 'oneWay', label: 'One Way' },
    { id: 'roundTrip', label: 'Round Trip' }
  ];

  return (
    <div className="flex items-center gap-10 max-sm:flex-col max-sm:items-start max-sm:gap-4">
      {tripTypes.map((type) => (
        <label key={type.id} className="flex min-w-[120px] items-center gap-3 cursor-pointer">
          <div className="relative">
            {selectedType === type.id ? (
              <svg width="26" height="26" viewBox="0 0 26 26" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M13 1C19.6274 1 25 6.37258 25 13C25 19.6274 19.6274 25 13 25C6.37258 25 1 19.6274 1 13C1 6.37258 6.37258 1 13 1Z" stroke="#006BDD" strokeWidth="2" strokeLinecap="round"/>
                <circle cx="13" cy="13" r="8" fill="#006BDD"/>
              </svg>
            ) : (
              <div className="w-[26px] h-[26px] aspect-[1/1] rounded-full border-2 border-solid border-[#006BDD]" />
            )}
            <input
              type="radio"
              name="tripType"
              value={type.id}
              checked={selectedType === type.id}
              onChange={(e) => onTypeChange(e.target.value)}
              className="absolute inset-0 opacity-0 cursor-pointer"
            />
          </div>
          <span className="flex-[1_0_0] text-[rgba(30,30,30,1)] text-lg font-normal leading-[25.2px]">
            {type.label}
          </span>
        </label>
      ))}
    </div>
  );
};

export default TripTypeSelector;
