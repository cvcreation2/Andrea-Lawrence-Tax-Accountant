import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Testimonials from './components/Testimonials';
import TrustBar from './components/TrustBar';
import About from './components/About';
import LocalSeo from './components/LocalSeo';
import FooterForm from './components/FooterForm';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans selection:bg-brand-orange selection:text-white">
      <Header />
      <main>
        <Hero />
        <Services />
        <Testimonials />
        <TrustBar />
        <About />
        <LocalSeo />
      </main>
      <FooterForm />
    </div>
  );
};

export default App;