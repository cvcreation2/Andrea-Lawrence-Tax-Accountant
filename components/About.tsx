import React from 'react';
import Button from './Button';
import { CheckCircle2 } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          
          {/* Image Column */}
          <div className="w-full lg:w-1/2">
            <div className="relative">
              <div className="absolute top-4 left-4 w-full h-full border-4 border-brand-orange rounded-2xl z-0"></div>
              <img 
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800" 
                alt="Andrea Lawrence - Tax Accountant" 
                className="relative z-10 w-full h-[500px] object-cover rounded-2xl shadow-xl"
              />
            </div>
          </div>

          {/* Text Column */}
          <div className="w-full lg:w-1/2">
            <h2 className="text-3xl md:text-4xl font-bold text-brand-navy mb-6">
              Meet Andrea Lawrence
            </h2>
            <h3 className="text-xl text-brand-orange font-semibold mb-6">
              Your Partner in Financial Success
            </h3>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              With over 16 years of experience serving the West Palm Beach community, I founded this firm with a simple mission: to make accounting accessible and stress-free for hardworking business owners.
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              While I handle all aspects of tax and accounting, I have a deep passion for the trucking industry. I understand the unique challenges of compliance, from IFTA reporting to MC numbers, and I take pride in keeping my clients on the road and profitable. When you work with me, you're not just a number—you're family.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              <div className="flex items-center text-brand-navy font-medium">
                <CheckCircle2 className="w-5 h-5 text-brand-orange mr-2" />
                Personalized Attention
              </div>
              <div className="flex items-center text-brand-navy font-medium">
                <CheckCircle2 className="w-5 h-5 text-brand-orange mr-2" />
                Trucking Industry Expert
              </div>
              <div className="flex items-center text-brand-navy font-medium">
                <CheckCircle2 className="w-5 h-5 text-brand-orange mr-2" />
                Year-Round Support
              </div>
              <div className="flex items-center text-brand-navy font-medium">
                <CheckCircle2 className="w-5 h-5 text-brand-orange mr-2" />
                Strategic Tax Planning
              </div>
            </div>

            <Button variant="primary" href="#contact">
              Schedule Your Appointment
            </Button>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;