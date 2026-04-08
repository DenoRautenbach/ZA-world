"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Wifi, WifiOff } from 'lucide-react';
import Footer from './Footer';

export default function ClientLayout({ children }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [lowDataMode, setLowDataMode] = useState(false);
  const pathname = usePathname();

  const NavLinks = () => (
    <>
      <Link href="/opportunities" onClick={() => setMobileMenuOpen(false)} className={`font-medium ${pathname && pathname.startsWith('/opportunities') ? 'text-[#007A4D]' : 'text-gray-600 hover:text-[#007A4D]'}`}>Browse</Link>
      <Link href="/learning-paths" onClick={() => setMobileMenuOpen(false)} className={`font-medium ${pathname === '/learning-paths' ? 'text-[#007A4D]' : 'text-gray-600 hover:text-[#007A4D]'}`}>Learning Paths</Link>
      <Link href="/about" onClick={() => setMobileMenuOpen(false)} className={`font-medium ${pathname === '/about' ? 'text-[#007A4D]' : 'text-gray-600 hover:text-[#007A4D]'}`}>About</Link>
    </>
  );

  return (
    <div className={`min-h-screen flex flex-col font-sans transition-colors duration-200 ${lowDataMode ? 'bg-white' : 'bg-[#F8F8F6]'}`}>
      <nav className={`sticky top-0 z-50 ${lowDataMode ? 'bg-white border-b border-gray-300' : 'bg-white/90 backdrop-blur-md border-b border-gray-200'} shadow-sm`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            
            {/* Logo */}
            <Link href="/" className="shrink-0 flex items-center cursor-pointer group" onClick={() => setMobileMenuOpen(false)}>
              <div className="w-8 h-8 bg-[#1A1A1A] rounded flex items-center justify-center mr-2 group-hover:bg-[#007A4D] transition-colors">
                <span className="text-white font-black text-lg">ZA</span>
              </div>
              <span className="font-extrabold text-xl tracking-tight text-[#1A1A1A]">World</span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center space-x-8">
              <NavLinks />
              
              {/* Low Data Toggle */}
              <button 
                onClick={() => setLowDataMode(!lowDataMode)}
                className={`flex items-center text-xs font-bold px-3 py-1.5 rounded-full border ${lowDataMode ? 'bg-[#007A4D] text-white border-[#007A4D]' : 'bg-gray-100 text-gray-600 border-gray-200 hover:bg-gray-200'}`}
                title="Toggle Low Data Mode"
              >
                {lowDataMode ? <WifiOff className="w-3.5 h-3.5 mr-1.5" /> : <Wifi className="w-3.5 h-3.5 mr-1.5" />}
                {lowDataMode ? 'Low Data: ON' : 'Data Saver'}
              </button>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center space-x-4">
              <button 
                onClick={() => setLowDataMode(!lowDataMode)}
                className={`p-1.5 rounded-full ${lowDataMode ? 'text-[#007A4D] bg-green-50' : 'text-gray-400 bg-gray-100'}`}
              >
                {lowDataMode ? <WifiOff className="w-5 h-5" /> : <Wifi className="w-5 h-5" />}
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-gray-600 hover:text-gray-900 focus:outline-none"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 p-4 space-y-4 shadow-lg absolute w-full left-0">
            <div className="flex flex-col space-y-4 px-2">
              <NavLinks />
            </div>
          </div>
        )}
      </nav>

      <main className="grow">
        {children}
      </main>

      <Footer />
    </div>
  );
}
