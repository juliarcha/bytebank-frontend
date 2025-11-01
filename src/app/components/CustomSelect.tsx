'use client';

import { useState, useRef } from 'react';
import ArrowDownIcon from './icons/ArrowDownIcon';
import { useClickOutside } from '@/hooks/useClickOutside';

interface CustomSelectProps {
  label: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
  className?: string;
  isRequired?: boolean;
}

const CustomSelect = ({ 
  label, 
  options, 
  value, 
  onChange, 
  className,
  isRequired 
}: CustomSelectProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const selectRef = useRef<HTMLDivElement>(null);

  useClickOutside(selectRef, () => setIsOpen(false));

  const handleSelect = (optionValue: string) => {
    onChange(optionValue);
    setIsOpen(false);
  };

  return (
    <div className={`relative ${className}`} ref={selectRef}>
      <label htmlFor={label} className="block text-small font-semibold text-brand-text-primary/70 mb-2">
        {label}
        {isRequired && <span className="text-brand-text-red-highlight ml-1">*</span>}
      </label>
      <button
        type="button"
        id={label}
        className="relative z-20 block w-full bg-white rounded-brand shadow-sm 
                   border border-brand-primary-dark 
                   focus:outline-none focus:ring-2 focus:ring-brand-text-green-highlight/50 focus:border-transparent
                   py-4 pl-4 pr-4 
                   flex justify-between items-center text-left"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="text-body text-brand-text-primary">{value}</span>
        <ArrowDownIcon className={`w-5 h-5 transition-all duration-200 ${isOpen ? 'rotate-180 text-brand-text-green-highlight' : 'text-brand-text-primary/80'}`} />
      </button>

      {isOpen && (
        <div className="absolute top-full -mt-4 pt-4 w-full bg-white shadow-lg border border-brand-text-green-highlight/40 z-10 rounded-b-brand rounded-t-none">
          <ul className="max-h-60 overflow-auto divide-y divide-gray-100">
            {options.map((option) => {
              const isSelected = option === value;
              return (
                <li
                  key={option}
                  className={`
                    px-4 py-4 text-center text-body text-brand-text-primary cursor-pointer transition-colors
                    ${isSelected 
                      ? 'bg-brand-text-green-highlight/15 font-semibold text-brand-text-primary/90' 
                      : 'hover:bg-brand-primary-dark/5'
                    }
                  `}
                  onClick={() => handleSelect(option)}
                >
                  {option}
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
};

export default CustomSelect;