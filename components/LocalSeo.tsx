import React from 'react';
import { MapPin } from 'lucide-react';

const LocalSeo: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Text Content */}
          <div>
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-blue-100 text-brand-navy text-sm font-semibold mb-6">
              <MapPin className="w-4 h-4 mr-2" />
              Serving South Florida
            </div>
            <h2 className="text-3xl font-bold text-brand-navy mb-6">
              Serving West Palm Beach & Beyond
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              Located conveniently in the heart of West Palm Beach, we are proud to serve our local community. Whether you are a small business owner in <strong>Greenacres</strong>, a trucker based in <strong>Delray Beach</strong>, or a family in <strong>Lake Worth</strong>, Andrea Lawrence Tax Accountant Inc. is your local financial partner.
            </p>
            <p className="text-lg text-gray-600">
              We understand the specific local tax regulations and economic landscape of Palm Beach County. Stop by our office or call us for a remote consultation.
            </p>
            <div className="mt-8">
               <h4 className="font-bold text-gray-900 mb-2">Service Areas:</h4>
               <ul className="grid grid-cols-2 gap-2 text-gray-600 text-sm">
                 <li className="flex items-center"><div className="w-1.5 h-1.5 bg-brand-orange rounded-full mr-2"></div>West Palm Beach</li>
                 <li className="flex items-center"><div className="w-1.5 h-1.5 bg-brand-orange rounded-full mr-2"></div>Lake Worth</li>
                 <li className="flex items-center"><div className="w-1.5 h-1.5 bg-brand-orange rounded-full mr-2"></div>Greenacres</li>
                 <li className="flex items-center"><div className="w-1.5 h-1.5 bg-brand-orange rounded-full mr-2"></div>Delray Beach</li>
                 <li className="flex items-center"><div className="w-1.5 h-1.5 bg-brand-orange rounded-full mr-2"></div>Boynton Beach</li>
                 <li className="flex items-center"><div className="w-1.5 h-1.5 bg-brand-orange rounded-full mr-2"></div>Wellington</li>
               </ul>
            </div>
          </div>

          {/* Map Embed */}
          <div className="h-[400px] w-full rounded-2xl overflow-hidden shadow-lg border border-gray-200">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3564.4168058268215!2d-80.1121773!3d26.699128299999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88d92a03a5f4e7e1%3A0x7dc77b0b842bb238!2sAndrea%20Lawrence%20Tax%20Accountant%2C%20Inc.!5e0!3m2!1sen!2sph!4v1765978206484!5m2!1sen!2sph" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Map of Andrea Lawrence Tax Accountant Inc."
            ></iframe>
          </div>

        </div>
      </div>
    </section>
  );
};

export default LocalSeo;