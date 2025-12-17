import React from 'react';
import { Quote, Star } from 'lucide-react';

interface ReviewCardProps {
  quote: string;
  author: string;
  role: string;
}

const ReviewCard: React.FC<ReviewCardProps> = ({ quote, author, role }) => (
  <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 flex flex-col h-full">
    <div className="flex mb-4 text-brand-orange">
      {[...Array(5)].map((_, i) => (
        <Star key={i} className="w-5 h-5 fill-current" />
      ))}
    </div>
    <Quote className="w-10 h-10 text-brand-navy/20 mb-4" />
    <p className="text-gray-600 italic mb-6 flex-grow text-lg">"{quote}"</p>
    <div>
      <h4 className="font-bold text-brand-navy text-lg">{author}</h4>
      <p className="text-sm text-gray-500 uppercase tracking-wide font-semibold">{role}</p>
    </div>
  </div>
);

const Testimonials: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-brand-navy mb-4">
            Trusted by Local Businesses
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We don't just file taxes; we build lasting partnerships. Here is what our clients have to say.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <ReviewCard 
            quote="Andrea saved my trucking business. I was drowning in IFTA paperwork, but she got everything sorted out quickly. Now I just drive and she handles the rest."
            author="Mike Rodriguez"
            role="Owner/Operator, Logistics"
          />
          <ReviewCard 
            quote="The peace of mind I get knowing my payroll is handled correctly every single month is priceless. Andrea is professional, responsive, and truly cares."
            author="Sarah Jenkins"
            role="Small Business Owner"
          />
          <ReviewCard 
            quote="I've been going to Andrea for years. She always finds deductions I didn't know existed. Fast, friendly, and incredibly knowledgeable about Florida tax laws."
            author="David Lewis"
            role="Local Contractor"
          />
        </div>
      </div>
    </section>
  );
};

export default Testimonials;