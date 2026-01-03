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

interface BookingInputsProps {
  fromLocation: string;
  toLocation: string;
  date: string;
  onFromChange: (value: string) => void;
  onToChange: (value: string) => void;
  onDateChange: (value: string) => void;
  onSubmit: () => void;
}

const fromLocations = [
  'Chennai, India',
  'Mumbai, India',
  'Delhi, India',
  'Bangalore, India',
  'Hyderabad, India',
  'Kolkata, India',
];

const toLocations = [
  'Umrah, Saudi Arabia',
  'Mecca, Saudi Arabia',
  'Medina, Saudi Arabia',
  'Jeddah, Saudi Arabia',
];

const BookingInputs: React.FC<BookingInputsProps> = ({
  fromLocation,
  toLocation,
  date,
  onFromChange,
  onToChange,
  onDateChange,
  onSubmit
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

  return (
    <div className="flex flex-col lg:flex-row items-stretch lg:items-end gap-4 md:gap-6 self-stretch w-full">
      <div className="flex flex-col items-start gap-2 flex-1 w-full">
        <label className="self-stretch text-[#797979] text-base md:text-lg font-normal">
          From
        </label>
        <Select value={fromLocation} onValueChange={onFromChange}>
          <SelectTrigger className="w-full h-12 md:h-14 border-[#C0C0C0] bg-white text-black text-base md:text-lg">
            <SelectValue placeholder="Select departure" />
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
          To
        </label>
        <Select value={toLocation} onValueChange={onToChange}>
          <SelectTrigger className="w-full h-12 md:h-14 border-[#C0C0C0] bg-white text-black text-base md:text-lg">
            <SelectValue placeholder="Select destination" />
          </SelectTrigger>
          <SelectContent className="bg-white z-50">
            {toLocations.map((location) => (
              <SelectItem key={location} value={location} className="text-black">
                {location}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex flex-col items-start gap-2 flex-1 w-full">
        <label className="self-stretch text-[#797979] text-base md:text-lg font-normal">
          Date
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

      <button
        onClick={onSubmit}
        type="button"
        className="flex justify-center items-center gap-2.5 bg-[#006BDD] px-6 md:px-9 py-3 md:py-4 rounded-[6px] w-full lg:w-auto hover:bg-[#0055B3] transition-colors h-12 md:h-14 whitespace-nowrap mt-2 lg:mt-0"
      >
        <span className="text-white text-center text-sm md:text-base font-normal">
          Enquire in Whatsapp
        </span>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M3.71402 3.04798C3.62409 3.00407 3.523 2.98828 3.42396 3.00267C3.32492 3.01706 3.23251 3.06096 3.15878 3.12864C3.08505 3.19632 3.03343 3.28465 3.01064 3.3821C2.98785 3.47956 2.99495 3.58162 3.03102 3.67498L5.87402 11.302C6.0417 11.7522 6.0417 12.2477 5.87402 12.698L3.03202 20.325C2.99614 20.4182 2.98913 20.5201 3.0119 20.6174C3.03468 20.7147 3.08619 20.8028 3.15974 20.8705C3.2333 20.9381 3.32549 20.982 3.42434 20.9966C3.52318 21.0111 3.62412 20.9956 3.71402 20.952L21.714 12.452C21.7996 12.4115 21.872 12.3475 21.9227 12.2675C21.9734 12.1875 22.0003 12.0947 22.0003 12C22.0003 11.9053 21.9734 11.8125 21.9227 11.7325C21.872 11.6525 21.7996 11.5885 21.714 11.548L3.71402 3.04798Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M6 12H22" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </div>
  );
};

export default BookingInputs;
