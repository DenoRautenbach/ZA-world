import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { LEARNING_PATHS } from '../../lib/data';

export default function LearningPaths() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-in fade-in duration-300">
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-extrabold text-[#1A1A1A] mb-4">Learning Paths</h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Don&apos;t know where to start? We&apos;ve mapped out step-by-step journeys to help you go from zero to employed, without spending money on fees.
        </p>
      </div>

      <div className="space-y-12">
        {LEARNING_PATHS.map((path) => (
          <div key={path.id} className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm">
            <div className="p-6 md:p-8 border-b border-gray-100 bg-gray-50/50 flex items-start gap-4">
              <div className="p-3 bg-white rounded-xl shadow-sm border border-gray-100 shrink-0">
                {path.icon}
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">{path.title}</h2>
                <p className="text-gray-600">{path.description}</p>
              </div>
            </div>
            
            <div className="p-6 md:p-8">
              <div className="relative border-l-2 border-gray-200 ml-4 md:ml-6 space-y-10 py-2">
                {path.steps.map((step, idx) => (
                  <div key={idx} className="relative pl-8 md:pl-10">
                    {/* Timeline Dot */}
                    <span className="absolute -left-[17px] top-1 w-8 h-8 rounded-full bg-[#007A4D] text-white flex items-center justify-center font-bold text-sm shadow-md ring-4 ring-white">
                      {step.num}
                    </span>
                    
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
                    <p className="text-gray-600 mb-3">{step.desc}</p>
                    
                    {step.linkUrl && (
                      <Link href={step.linkUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-[#007A4D] font-semibold hover:underline">
                        {step.linkText} <ArrowRight className="w-4 h-4 ml-1" />
                      </Link>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
