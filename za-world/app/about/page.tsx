import React from 'react';
import { HeartHandshake, CheckCircle2 } from 'lucide-react';

export default function About() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 animate-in fade-in duration-300">
      <div className="text-center mb-12">
        <HeartHandshake className="w-16 h-16 text-[#DE3831] mx-auto mb-6" />
        <h1 className="text-4xl font-extrabold text-[#1A1A1A] mb-4">About ZA World</h1>
        <p className="text-xl text-gray-600">Built for youth, by youth. 🇿🇦</p>
      </div>

      <div className="prose prose-lg text-gray-700">
        <p className="mb-6">
          <strong>ZA World</strong> was created to solve a simple but frustrating problem: there are thousands of life-changing opportunities for young South Africans, but they are scattered across the internet, hard to find, and often obscured by scams or programs that demand money upfront.
        </p>
        <p className="mb-6">
          We believe that talent is everywhere, but opportunity is not. A lack of finances should never be the reason a young person cannot upskill themselves or find meaningful work.
        </p>
        
        <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">Our Promise</h2>
        <ul className="space-y-4 mb-8">
          <li className="flex items-start">
            <CheckCircle2 className="w-6 h-6 text-[#007A4D] mr-3 mt-1 shrink-0" />
            <span><strong>Always Free:</strong> We will never list an opportunity that requires you to pay to apply or pay to learn.</span>
          </li>
          <li className="flex items-start">
            <CheckCircle2 className="w-6 h-6 text-[#007A4D] mr-3 mt-1 shrink-0" />
            <span><strong>Verified:</strong> We do our best to verify that the organisations listed are legitimate and actually support youth development.</span>
          </li>
          <li className="flex items-start">
            <CheckCircle2 className="w-6 h-6 text-[#007A4D] mr-3 mt-1 shrink-0" />
            <span><strong>Accessible:</strong> We keep our site lightweight so it loads fast on mobile phones and doesn&apos;t drain your data.</span>
          </li>
        </ul>

        <div className="bg-[#FFB612]/10 border border-[#FFB612]/30 p-6 rounded-xl mt-12 text-center">
          <h3 className="font-bold text-xl text-gray-900 mb-2">Want to list an opportunity?</h3>
          <p className="text-gray-700 mb-4">Are you an NGO, company, or educational institute offering a free programme for youth?</p>
          <button className="bg-[#1A1A1A] text-white px-6 py-3 rounded-lg font-bold hover:bg-gray-800 transition-colors">
            Submit a Listing via Email
          </button>
        </div>
      </div>
    </div>
  );
}
