import React, { useState } from 'react';
import Button from './Button';
import { Phone, Mail } from 'lucide-react';

const FooterForm: React.FC = () => {
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('submitting');
    // Simulate API call
    setTimeout(() => {
      setFormState('success');
    }, 1500);
  };

  return (
    <footer id="contact" className="bg-brand-navy text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
          
          {/* Call to Action Text */}
          <div className="flex flex-col justify-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">
              Need a Tax Expert?
            </h2>
            <p className="text-blue-100 text-lg mb-8 leading-relaxed">
              Don't let the IRS stress you out. Leave your number and we'll call you back within 24 hours to schedule your free consultation.
            </p>
            <div className="space-y-4">
              <a href="tel:5616708920" className="flex items-center text-2xl font-bold text-brand-orange hover:text-white transition-colors">
                <Phone className="w-6 h-6 mr-3" />
                (561) 670-8920
              </a>
              <div className="flex items-center text-blue-100">
                <Mail className="w-5 h-5 mr-3" />
                info@andrealawrencetax.com
              </div>
            </div>
          </div>

          {/* Lead Form */}
          <div className="bg-white rounded-xl p-8 shadow-2xl">
            {formState === 'success' ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-10">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                  <Phone className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Request Received!</h3>
                <p className="text-gray-600">We will call you shortly to confirm your appointment.</p>
                <button 
                  onClick={() => setFormState('idle')}
                  className="mt-6 text-brand-orange font-semibold underline"
                >
                  Send another request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Get Your Free Consultation</h3>
                
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-orange focus:border-transparent outline-none transition-all text-gray-900"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                  <input 
                    type="tel" 
                    id="phone" 
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-orange focus:border-transparent outline-none transition-all text-gray-900"
                    placeholder="(561) 555-0123"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                  <input 
                    type="email" 
                    id="email" 
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-orange focus:border-transparent outline-none transition-all text-gray-900"
                    placeholder="john@business.com"
                  />
                </div>

                <Button 
                  type="submit" 
                  variant="primary" 
                  fullWidth 
                  className="mt-2 text-lg font-bold"
                  disabled={formState === 'submitting'}
                >
                  {formState === 'submitting' ? 'Sending...' : 'Request Call Back'}
                </Button>
                
                <p className="text-xs text-gray-400 text-center mt-4">
                  Your information is secure. We never share your data.
                </p>
              </form>
            )}
          </div>
        </div>

        <div className="border-t border-blue-800 pt-8 mt-8 text-center text-blue-300 text-sm">
          <p>&copy; {new Date().getFullYear()} Andrea Lawrence Tax Accountant Inc. All rights reserved.</p>
          <p className="mt-2">West Palm Beach, FL &bull; Certified QuickBooks ProAdvisor</p>
        </div>
      </div>
    </footer>
  );
};

export default FooterForm;