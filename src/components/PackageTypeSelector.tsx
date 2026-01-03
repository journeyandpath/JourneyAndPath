import React from 'react';

interface PackageTypeSelectorProps {
  selectedType: string;
  onTypeChange: (type: string) => void;
  activeTab: string;
}

const PackageTypeSelector: React.FC<PackageTypeSelectorProps> = ({ selectedType, onTypeChange, activeTab }) => {
  const umrahPackages = [
    { id: 'economy', label: 'Economy' },
    { id: 'standard', label: 'Standard' },
    { id: 'premium', label: 'Premium' }
  ];

  const tourPackages = [
    { id: 'group', label: 'Group Tour' },
    { id: 'private', label: 'Private Tour' },
    { id: 'family', label: 'Family Package' }
  ];

  const packages = activeTab === 'umrah' ? umrahPackages : tourPackages;

  return (
    <div className="flex items-center gap-6 md:gap-10 flex-wrap">
      {packages.map((pkg) => (
        <label key={pkg.id} className="flex min-w-[100px] items-center gap-3 cursor-pointer">
          <div className="relative">
            {selectedType === pkg.id ? (
              <svg width="26" height="26" viewBox="0 0 26 26" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M13 1C19.6274 1 25 6.37258 25 13C25 19.6274 19.6274 25 13 25C6.37258 25 1 19.6274 1 13C1 6.37258 6.37258 1 13 1Z" stroke="#006BDD" strokeWidth="2" strokeLinecap="round"/>
                <circle cx="13" cy="13" r="8" fill="#006BDD"/>
              </svg>
            ) : (
              <div className="w-[26px] h-[26px] aspect-[1/1] rounded-full border-2 border-solid border-[#006BDD]" />
            )}
            <input
              type="radio"
              name="packageType"
              value={pkg.id}
              checked={selectedType === pkg.id}
              onChange={(e) => onTypeChange(e.target.value)}
              className="absolute inset-0 opacity-0 cursor-pointer"
            />
          </div>
          <span className="text-[rgba(30,30,30,1)] text-base md:text-lg font-normal">
            {pkg.label}
          </span>
        </label>
      ))}
    </div>
  );
};

export default PackageTypeSelector;