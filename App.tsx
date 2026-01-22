import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import SpecializedServices from './components/SpecializedServices';
import WhyChooseUs from './components/WhyChooseUs';
import MissionValues from './components/MissionValues';
import MedicalEquipment from './components/MedicalEquipment';
import TrustAndTeam from './components/TrustAndTeam';
import CustomerJourney from './components/CustomerJourney';
import ContactAndMap from './components/ContactAndMap';
import MegaFooter from './components/MegaFooter';
import MobileStickyCTA from './components/MobileStickyCTA';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col relative">
      <Header />
      
      <main className="flex-grow">
        {/* Navigation Target: #home */}
        <section id="home">
          <Hero />
        </section>

        {/* Navigation Target: #about */}
        <section id="about" className="bg-white">
          <MissionValues />
        </section>

        {/* Navigation Target: #services */}
        <section id="services" className="bg-slate-50">
          <SpecializedServices />
        </section>

        {/* Navigation Target: #why-choose-us */}
        <section id="why-choose-us" className="bg-white">
          <WhyChooseUs />
        </section>

        {/* Additional Clinical Info Section */}
        <section id="team" className="bg-slate-50">
          <TrustAndTeam />
        </section>

        {/* Medical Equipment Hub */}
        <section id="equipment" className="bg-white">
          <MedicalEquipment />
        </section>

        {/* Reviews Section */}
        <section id="reviews" className="bg-slate-50">
          <CustomerJourney />
        </section>

        {/* Navigation Target: #contact */}
        <section id="contact" className="bg-white">
          <ContactAndMap />
        </section>
      </main>

      <MegaFooter />
      <MobileStickyCTA />
    </div>
  );
};

export default App;