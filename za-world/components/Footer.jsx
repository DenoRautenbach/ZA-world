import React from 'react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-[#1A1A1A] text-gray-300 py-12 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <Link href="/" className="flex items-center mb-4 cursor-pointer">
              <div className="w-6 h-6 bg-white rounded flex items-center justify-center mr-2">
                <span className="text-[#1A1A1A] font-black text-xs">ZA</span>
              </div>
              <span className="font-extrabold text-lg text-white">World</span>
            </Link>
            <p className="text-sm text-gray-400 mb-4 max-w-xs">
              Connecting young South Africans to free learnerships, bursaries, and career resources.
            </p>
            <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider">
              <span className="text-[#007A4D]">Growth.</span>
              <span className="text-[#FFB612]">Access.</span>
              <span className="text-[#DE3831]">Future.</span>
            </div>
          </div>
          
          <div>
            <h3 className="font-bold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link href="/opportunities" className="hover:text-white transition-colors">Browse Opportunities</Link></li>
              <li><Link href="/learning-paths" className="hover:text-white transition-colors">Learning Paths</Link></li>
              <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-bold text-white mb-4">Legal</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              <li className="pt-4">
                <p>Built for youth, by youth. 🇿🇦</p>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-8 pt-8 text-sm text-center text-gray-500">
          &copy; {new Date().getFullYear()} ZA World. All rights reserved. Not affiliated with any government entity.
        </div>
      </div>
    </footer>
  );
}
