"use client";

import React, { useState, useMemo } from 'react';
import { Search, DollarSign, Filter } from 'lucide-react';
import { CATEGORIES, OPPORTUNITIES } from '../../lib/data';
import { OpportunityCard } from '../../components/ui';

export default function OpportunitiesList() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [stipendOnly, setStipendOnly] = useState(false);
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const filteredOpportunities = useMemo(() => {
    return OPPORTUNITIES.filter(opp => {
      const matchesSearch = opp.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            opp.organisation.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            opp.tags.some(t => t.toLowerCase().includes(searchTerm.toLowerCase()));
      const matchesCategory = activeCategory === 'All' || opp.category === activeCategory;
      const matchesStipend = !stipendOnly || opp.stipend === true;
      
      return matchesSearch && matchesCategory && matchesStipend;
    });
  }, [searchTerm, activeCategory, stipendOnly]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-in fade-in duration-300">
      <div className="flex flex-col md:flex-row gap-8">
        
        {/* Mobile Filter Toggle */}
        <button 
          className="md:hidden flex items-center justify-center bg-white border border-gray-200 p-3 rounded-lg font-medium shadow-sm"
          onClick={() => setShowMobileFilters(!showMobileFilters)}
        >
          <Filter className="w-5 h-5 mr-2" /> 
          {showMobileFilters ? 'Hide Filters' : 'Show Filters'}
        </button>

        {/* Sidebar Filters */}
        <aside className={`${showMobileFilters ? 'block' : 'hidden'} md:block w-full md:w-64 shrink-0 space-y-8`}>
          <div>
            <h3 className="font-bold text-lg mb-4">Search</h3>
            <div className="relative">
              <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input 
                type="text" 
                placeholder="Keywords, tags..." 
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#007A4D] focus:border-transparent outline-none"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">Category</h3>
            <div className="space-y-2">
              {CATEGORIES.filter(c => c !== 'Learning Paths').map(cat => (
                <label key={cat} className="flex items-center cursor-pointer">
                  <input 
                    type="radio" 
                    name="category" 
                    className="w-4 h-4 text-[#007A4D] border-gray-300 focus:ring-[#007A4D]"
                    checked={activeCategory === cat}
                    onChange={() => setActiveCategory(cat)}
                  />
                  <span className="ml-2 text-gray-700">{cat}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">Financial Support</h3>
            <label className="flex items-center cursor-pointer bg-white p-3 rounded-lg border border-gray-200 shadow-sm">
              <input 
                type="checkbox" 
                className="w-5 h-5 text-[#FFB612] border-gray-300 rounded focus:ring-[#FFB612]"
                checked={stipendOnly}
                onChange={(e) => setStipendOnly(e.target.checked)}
              />
              <span className="ml-3 font-medium text-gray-800 flex items-center">
                Has Stipend <DollarSign className="w-4 h-4 ml-1 text-[#996D00]" />
              </span>
            </label>
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex-1">
          <div className="mb-6 flex justify-between items-center">
            <h1 className="text-2xl font-bold text-[#1A1A1A]">Opportunities</h1>
            <span className="text-gray-500 text-sm font-medium">Showing {filteredOpportunities.length} results</span>
          </div>

          {filteredOpportunities.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {filteredOpportunities.map(opp => (
                <OpportunityCard key={opp.id} opp={opp} />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-xl p-10 text-center border border-gray-200 shadow-sm">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">No results found</h3>
              <p className="text-gray-600 mb-6 max-w-md mx-auto">
                We couldn&apos;t find any opportunities matching your filters. Don&apos;t give up! Try removing some filters or check back soon.
              </p>
              <button 
                onClick={() => {
                  setSearchTerm('');
                  setActiveCategory('All');
                  setStipendOnly(false);
                }}
                className="bg-[#007A4D] text-white px-6 py-2 rounded-lg font-medium hover:bg-[#00633E] transition-colors"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
