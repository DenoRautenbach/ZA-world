import React from 'react';
import Link from 'next/link';
import { Calendar, DollarSign, MapPin, ArrowRight } from 'lucide-react';

export const DeadlineBadge = ({ deadline }) => {
  const isRolling = deadline.toLowerCase() === 'rolling';
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${isRolling ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
      <Calendar className="w-3 h-3 mr-1" />
      {isRolling ? 'Rolling Deadline' : `Closes: ${deadline}`}
    </span>
  );
};

export const StipendTag = () => (
  <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-[#FFB612]/20 text-[#996D00] border border-[#FFB612]/40">
    <DollarSign className="w-3 h-3 mr-0.5" /> Stipend
  </span>
);

export const CategoryPill = ({ category, active, onClick }) => (
  <button
    onClick={onClick}
    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap
      ${active 
        ? 'bg-[#007A4D] text-white shadow-sm' 
        : 'bg-white text-[#1A1A1A] border border-gray-200 hover:border-[#007A4D] hover:bg-[#007A4D]/5'
      }`}
  >
    {category}
  </button>
);

export const OpportunityCard = ({ opp }) => (
  <Link 
    href={`/opportunities/${opp.slug}`}
    className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow flex flex-col h-full group"
  >
    <div className="p-5 grow">
      <div className="flex justify-between items-start mb-3">
        <span className="text-xs font-bold text-[#007A4D] uppercase tracking-wider">{opp.category}</span>
        {opp.stipend && <StipendTag />}
      </div>
      <h3 className="text-lg font-bold text-[#1A1A1A] leading-tight mb-1">{opp.title}</h3>
      <p className="text-sm font-medium text-gray-600 mb-4">{opp.organisation}</p>
      
      <p className="text-sm text-gray-600 mb-4 line-clamp-2">{opp.description}</p>
      
      <div className="space-y-2 mt-auto">
        <div className="flex items-center text-xs text-gray-500">
          <MapPin className="w-3.5 h-3.5 mr-1.5 shrink-0" />
          <span className="truncate">{opp.location}</span>
        </div>
        <DeadlineBadge deadline={opp.deadline} />
      </div>
    </div>
    <div className="px-5 py-3 border-t border-gray-50 bg-gray-50/50 flex items-center justify-between">
      <span className="text-sm font-semibold text-[#007A4D]">View Details</span>
      <ArrowRight className="w-4 h-4 text-[#007A4D] group-hover:translate-x-1 transition-transform" />
    </div>
  </Link>
);
