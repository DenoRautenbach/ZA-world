"use client";

import React from 'react';
import Link from 'next/link';
import { CATEGORIES, OPPORTUNITIES } from '../lib/data';
import { OpportunityCard, CategoryPill } from '../components/ui';

export default function Home() {
  return (
    <div className="animate-in fade-in duration-300">
      {/* Hero Section */}
      <section className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="max-w-3xl">
            <div className="flex items-center space-x-2 mb-6">
              <span className="h-1 w-8 bg-[#007A4D] rounded-full"></span>
              <span className="h-1 w-8 bg-[#FFB612] rounded-full"></span>
              <span className="h-1 w-8 bg-[#DE3831] rounded-full"></span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-[#1A1A1A] tracking-tight leading-tight mb-6">
              Your future starts here.<br/>
              <span className="text-[#007A4D]">No fees. No excuses.</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl">
              Free learnerships, bursaries, coding schools, and jobs for South African youth. Find your path to success regardless of your financial background.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                href="/opportunities"
                className="bg-[#007A4D] text-white px-8 py-3.5 rounded-lg font-bold text-lg hover:bg-[#00633E] transition-colors flex items-center justify-center shadow-sm"
              >
                Browse Opportunities
              </Link>
              <Link 
                href="/learning-paths"
                className="bg-white text-[#1A1A1A] border-2 border-gray-200 px-8 py-3.5 rounded-lg font-bold text-lg hover:border-[#FFB612] transition-colors flex items-center justify-center"
              >
                See Learning Paths
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="bg-[#1A1A1A] text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center divide-y md:divide-y-0 md:divide-x divide-gray-700">
            <div className="pb-4 md:pb-0">
              <p className="text-3xl font-black text-[#FFB612] mb-1">120+</p>
              <p className="text-sm font-medium text-gray-300 uppercase tracking-wide">Opportunities Listed</p>
            </div>
            <div className="py-4 md:py-0">
              <p className="text-3xl font-black text-[#007A4D] mb-1">R 0</p>
              <p className="text-sm font-medium text-gray-300 uppercase tracking-wide">Application Fees</p>
            </div>
            <div className="pt-4 md:pt-0">
              <p className="text-3xl font-black text-[#DE3831] mb-1">National</p>
              <p className="text-sm font-medium text-gray-300 uppercase tracking-wide">& Remote Options</p>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Filters */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-[#1A1A1A]">Explore by Category</h2>
        </div>
        <div className="flex overflow-x-auto pb-4 gap-3 hide-scrollbar">
          {CATEGORIES.slice(1, 6).map(cat => (
            <Link key={cat} href="/opportunities">
              <CategoryPill category={cat} active={false} onClick={() => {}} />
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Section */}
      <section className="py-8 pb-20 bg-gray-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-[#1A1A1A]">Featured Opportunities</h2>
            <Link href="/opportunities" className="text-[#007A4D] font-semibold hover:underline hidden sm:block">
              View all →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {OPPORTUNITIES.filter(o => o.featured).slice(0,3).map(opp => (
              <OpportunityCard key={opp.id} opp={opp} />
            ))}
          </div>
          <Link href="/opportunities" className="mt-8 text-center flex items-center justify-center w-full bg-white border border-gray-200 text-[#1A1A1A] font-semibold py-3 rounded-lg sm:hidden">
            View all opportunities
          </Link>
        </div>
      </section>
    </div>
  );
}
