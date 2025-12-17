import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import Button from './Button';

const Hero: React.FC = () => {
  return (
    <section className="relative pt-20 pb-16 md:pt-32 md:pb-24 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/id/454/1920/1080" 
          alt="Andrea Lawrence Tax Preparation Office Florida"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-hero-overlay"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center md:text-left">
        <div className="md:w-2/3 lg:w-1/2">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-brand-orange/20 border border-brand-orange/30 backdrop-blur-sm mb-6">
            <CheckCircle2 className="w-4 h-4 text-brand-orange mr-2" />
            <span className="text-white text-sm font-semibold tracking-wide uppercase">Tax Season Without the Stress</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6 drop-shadow-lg">
            Tax Accountant <br/>
            <span className="text-brand-orange">West Palm Beach</span>
          </h1>
          
          <p className="text-xl text-gray-100 mb-8 font-medium leading-relaxed drop-shadow-md">
            Precision Accounting for Your Business & Life. Expert tax preparation, payroll, and bookkeeping. We handle the numbers so you can handle your business.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <Button variant="primary" href="#contact" className="text-lg px-8 py-4 shadow-xl">
              Get Your Free Consultation
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button variant="outline" href="tel:5616708920" className="text-lg px-8 py-4">
              Call (561) 670-8920
            </Button>
          </div>
        </div>
      </div>
      
      {/* Decorative bottom curve */}
      <div className="absolute bottom-0 left-0 right-0">
         <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320" className="w-full h-auto text-brand-grey fill-current">
            <path fillOpacity="1" d="M0,224L48,213.3C96,203,192,181,288,181.3C384,181,480,203,576,224C672,245,768,267,864,261.3C960,256,1056,224,1152,197.3C1248,171,1344,149,1392,138.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
        </svg>
      </div>
    </section>
  );
};

export default Hero;