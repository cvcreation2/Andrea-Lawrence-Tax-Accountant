import React from 'react';
import { FileText, DollarSign, Truck, Check } from 'lucide-react';
import { ServiceCardProps } from '../types';

const ServiceCard: React.FC<ServiceCardProps> = ({ title, description, Icon, highlight }) => (
  <div className={`relative p-8 rounded-2xl transition-transform hover:-translate-y-2 duration-300 ${highlight ? 'bg-brand-navy text-white shadow-2xl ring-4 ring-brand-orange/50 scale-105 z-10' : 'bg-white shadow-lg text-gray-800 border border-gray-100'}`}>
    {highlight && (
      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
        <span className="bg-brand-orange text-white text-xs font-bold px-4 py-1 rounded-full uppercase tracking-wider">
          Most Popular
        </span>
      </div>
    )}
    <div className={`w-14 h-14 rounded-lg flex items-center justify-center mb-6 ${highlight ? 'bg-white/10' : 'bg-brand-orange/10'}`}>
      <Icon className={`w-8 h-8 ${highlight ? 'text-brand-orange' : 'text-brand-navy'}`} />
    </div>
    <h3 className="text-2xl font-bold mb-4">{title}</h3>
    <p className={`${highlight ? 'text-gray-200' : 'text-gray-600'} leading-relaxed`}>
      {description}
    </p>
    <div className="mt-6">
       <a href="#contact" className={`inline-flex items-center text-sm font-semibold ${highlight ? 'text-brand-orange hover:text-white' : 'text-brand-navy hover:text-brand-orange'} transition-colors`}>
         Learn More <Check className="w-4 h-4 ml-1" />
       </a>
    </div>
  </div>
);

const Services: React.FC = () => {
  return (
    <section id="services" className="py-20 bg-brand-grey">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-brand-navy mb-4">
            Specialized Accounting Services
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            From personal returns to complex trucking compliance, we have the expertise to protect your bottom line.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-4 lg:gap-8 items-start">
          <ServiceCard 
            title="Tax Preparation"
            description="Expert filing for individuals and corporations. We maximize your deductions and ensure 100% compliance with current IRS tax codes."
            Icon={FileText}
          />

          <ServiceCard 
            title="Trucking Compliance"
            description="The Trucker's Choice. We specialize in IFTA fuel tax reporting, IRP, and MC Number compliance. Keep your wheels turning while we handle the paperwork."
            Icon={Truck}
            highlight={true}
          />

          <ServiceCard 
            title="Payroll Specialists"
            description="On-time, worry-free reporting. We manage your entire payroll process, from direct deposits to year-end W2s and 1099s."
            Icon={DollarSign}
          />
        </div>
      </div>
    </section>
  );
};

export default Services;