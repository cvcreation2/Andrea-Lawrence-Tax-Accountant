import React from 'react';
import { ShieldCheck, Award, Clock } from 'lucide-react';

const TrustBar: React.FC = () => {
  return (
    <section id="trust" className="bg-white border-y border-gray-100 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap justify-center md:justify-around items-center gap-8 md:gap-12 opacity-80 grayscale hover:grayscale-0 transition-all duration-500">
          
          <div className="flex items-center space-x-3 group">
            <ShieldCheck className="w-10 h-10 text-green-600" />
            <div className="text-left">
              <div className="font-bold text-gray-800 leading-tight">QuickBooks</div>
              <div className="text-xs text-gray-500 font-semibold uppercase">Certified ProAdvisor</div>
            </div>
          </div>

          <div className="h-8 w-px bg-gray-200 hidden md:block"></div>

          <div className="flex items-center space-x-3 group">
            <Award className="w-10 h-10 text-blue-800" />
            <div className="text-left">
              <div className="font-bold text-gray-800 leading-tight">IRS Authorized</div>
              <div className="text-xs text-gray-500 font-semibold uppercase">E-File Provider</div>
            </div>
          </div>

          <div className="h-8 w-px bg-gray-200 hidden md:block"></div>

          <div className="flex items-center space-x-3 group">
            <Clock className="w-10 h-10 text-brand-orange" />
            <div className="text-left">
              <div className="font-bold text-gray-800 leading-tight">16+ Years</div>
              <div className="text-xs text-gray-500 font-semibold uppercase">Professional Experience</div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default TrustBar;