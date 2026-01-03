import React, { useState } from 'react';
import { format } from 'date-fns';
import { CalendarIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { Button } from '@/components/ui/button';
import { ModernButton } from './ui/ModernButton';

interface EnquiryInputsProps {
  fromLocation: string;
  destination: string;
  travelers: string;
  date: string;
  onFromChange: (value: string) => void;
  onDestinationChange: (value: string) => void;
  onTravelersChange: (value: string) => void;
  onDateChange: (value: string) => void;
  onSubmit: () => void;
  activeTab: string;
}

const fromLocations = [
  'Chennai, India',
  'Mumbai, India',
  'Delhi, India',
  'Bangalore, India',
  'Hyderabad, India',
  'Kolkata, India',
];

const umrahDestinations = [
  'Mecca & Medina',
  'Mecca Only',
  'Medina Only',
  'Full Umrah Package',
];

const tourDestinations = [
  'Dubai, UAE',
  'Singapore',
  'Malaysia',
  'Thailand',
  'Maldives',
  'Europe Tour',
];

const travelerOptions = ['1', '2', '3', '4', '5', '6+'];

const EnquiryInputs: React.FC<EnquiryInputsProps> = ({
  fromLocation,
  destination,
  travelers,
  date,
  onFromChange,
  onDestinationChange,
  onTravelersChange,
  onDateChange,
  onSubmit,
  activeTab
}) => {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(
    date ? new Date(date) : undefined
  );

  const handleDateSelect = (newDate: Date | undefined) => {
    setSelectedDate(newDate);
    if (newDate) {
      onDateChange(format(newDate, 'yyyy-MM-dd'));
    }
  };

  const destinations = activeTab === 'umrah' ? umrahDestinations : tourDestinations;

  return (
    <div className="flex flex-col lg:flex-row items-stretch lg:items-end gap-4 md:gap-5 self-stretch w-full">
      <div className="flex flex-col items-start gap-2 flex-1 w-full">
        <label className="self-stretch text-[#797979] text-base md:text-lg font-normal">
          From
        </label>
        <Select value={fromLocation} onValueChange={onFromChange}>
          <SelectTrigger className="w-full h-12 md:h-14 border-[#C0C0C0] bg-white text-black text-base md:text-lg">
            <SelectValue placeholder="Select city" />
          </SelectTrigger>
          <SelectContent className="bg-white z-50">
            {fromLocations.map((location) => (
              <SelectItem key={location} value={location} className="text-black">
                {location}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex flex-col items-start gap-2 flex-1 w-full">
        <label className="self-stretch text-[#797979] text-base md:text-lg font-normal">
          {activeTab === 'umrah' ? 'Package' : 'Destination'}
        </label>
        <Select value={destination} onValueChange={onDestinationChange}>
          <SelectTrigger className="w-full h-12 md:h-14 border-[#C0C0C0] bg-white text-black text-base md:text-lg">
            <SelectValue placeholder="Select destination" />
          </SelectTrigger>
          <SelectContent className="bg-white z-50">
            {destinations.map((dest) => (
              <SelectItem key={dest} value={dest} className="text-black">
                {dest}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex flex-col items-start gap-2 w-full lg:w-28">
        <label className="self-stretch text-[#797979] text-base md:text-lg font-normal">
          Travelers
        </label>
        <Select value={travelers} onValueChange={onTravelersChange}>
          <SelectTrigger className="w-full h-12 md:h-14 border-[#C0C0C0] bg-white text-black text-base md:text-lg">
            <SelectValue placeholder="Select" />
          </SelectTrigger>
          <SelectContent className="bg-white z-50">
            {travelerOptions.map((num) => (
              <SelectItem key={num} value={num} className="text-black">
                {num}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex flex-col items-start gap-2 flex-1 w-full">
        <label className="self-stretch text-[#797979] text-base md:text-lg font-normal">
          Preferred Date
        </label>
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              className={cn(
                "w-full h-12 md:h-14 justify-between border-[#C0C0C0] bg-white text-black text-base md:text-lg font-normal hover:bg-gray-50",
                !selectedDate && "text-muted-foreground"
              )}
            >
              {selectedDate ? format(selectedDate, "PPP") : <span>Pick a date</span>}
              <CalendarIcon className="h-5 w-5 text-black" />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0 bg-white z-50" align="start">
            <Calendar
              mode="single"
              selected={selectedDate}
              onSelect={handleDateSelect}
              initialFocus
              className={cn("p-3 pointer-events-auto")}
            />
          </PopoverContent>
        </Popover>
      </div>

      <ModernButton
        onClick={onSubmit}
        type="button"
        className="w-full lg:w-auto h-12 md:h-14 mt-2 lg:mt-0"
      >
        Enquire Now
      </ModernButton>
    </div>
  );
};

export default EnquiryInputs;