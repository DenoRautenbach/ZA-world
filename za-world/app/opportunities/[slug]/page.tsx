import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ChevronLeft, MapPin, Calendar, DollarSign, CheckCircle2, Globe2 } from 'lucide-react';
import { OPPORTUNITIES } from '../../../lib/data';
import { StipendTag } from '../../../components/ui';

export default async function OpportunityDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const opp = OPPORTUNITIES.find(o => o.slug === slug);

  if (!opp) {
    notFound();
  }

  return (
    <div className="bg-white min-h-screen pb-20 animate-in fade-in duration-300">
      {/* Header Banner */}
      <div className="bg-gray-50 border-b border-gray-200 pt-8 pb-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link 
            href="/opportunities"
            className="flex items-center text-[#007A4D] font-semibold hover:underline mb-6 transition-all"
          >
            <ChevronLeft className="w-5 h-5 mr-1" /> Back to Opportunities
          </Link>
          
          <div className="flex items-center space-x-3 mb-4">
            <span className="bg-white px-3 py-1 rounded border border-gray-200 text-sm font-bold text-[#007A4D] uppercase tracking-wider shadow-sm">
              {opp.category}
            </span>
            {opp.stipend && <StipendTag />}
          </div>
          
          <h1 className="text-3xl md:text-4xl font-extrabold text-[#1A1A1A] mb-2 leading-tight">
            {opp.title}
          </h1>
          <p className="text-xl font-medium text-gray-600 flex items-center">
             {opp.organisation}
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row gap-10">
          
          {/* Main Description */}
          <div className="flex-1 space-y-8">
            <section>
              <h2 className="text-2xl font-bold mb-4 text-[#1A1A1A]">About this opportunity</h2>
              <div className="prose prose-green max-w-none text-gray-700 text-lg leading-relaxed">
                {/* Simulating markdown rendering */}
                {opp.description.split('\n').map((paragraph, idx) => (
                  <p key={idx} className="mb-4">{paragraph}</p>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-[#1A1A1A]">Requirements</h2>
              <ul className="space-y-3 bg-gray-50 p-6 rounded-xl border border-gray-100">
                {opp.requirements.map((req, idx) => (
                  <li key={idx} className="flex items-start">
                    <CheckCircle2 className="w-6 h-6 text-[#007A4D] mr-3 shrink-0 mt-0.5" />
                    <span className="text-gray-800 font-medium">{req}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Sticky Sidebar */}
          <div className="w-full md:w-80 shrink-0">
            <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm sticky top-6">
              <h3 className="font-bold text-lg border-b border-gray-100 pb-4 mb-4">Key Information</h3>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-start">
                  <MapPin className="w-5 h-5 text-gray-400 mr-3 mt-0.5" />
                  <div>
                    <p className="text-sm text-gray-500 font-medium uppercase tracking-wide">Location</p>
                    <p className="font-semibold text-gray-900">{opp.location}</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <Calendar className="w-5 h-5 text-gray-400 mr-3 mt-0.5" />
                  <div>
                    <p className="text-sm text-gray-500 font-medium uppercase tracking-wide">Deadline</p>
                    <p className="font-semibold text-gray-900">{opp.deadline}</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <DollarSign className="w-5 h-5 text-gray-400 mr-3 mt-0.5" />
                  <div>
                    <p className="text-sm text-gray-500 font-medium uppercase tracking-wide">Financial Info</p>
                    <p className="font-semibold text-gray-900">
                      {opp.stipend ? 'Stipend provided' : 'No fees required. Unpaid.'}
                    </p>
                  </div>
                </div>
              </div>

              <a 
                href={opp.applyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full bg-[#007A4D] text-white text-center py-4 rounded-lg font-bold text-lg hover:bg-[#00633E] transition-colors shadow-md"
              >
                Apply Now — It&apos;s Free
              </a>
              <p className="text-xs text-center text-gray-500 mt-3 flex items-center justify-center">
                Opens external site <Globe2 className="w-3 h-3 ml-1" />
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export function generateStaticParams() {
  return OPPORTUNITIES.map((opp) => ({
    slug: opp.slug,
  }));
}
