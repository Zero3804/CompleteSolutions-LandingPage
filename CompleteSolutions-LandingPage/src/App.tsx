import { Navbar } from './components/navbar/Navbar';
import { Hero } from './components/hero/Hero';
import { OurProcess } from './components/ourprocess/OurProcess';
import { Partner } from './components/partner/Partner';
import { CTA } from './components/cta/CTA';
import { Footer } from './components/footer/Footer';

function App() {
  const handlePartnerClick = () => {
    console.log('Partner clicked');
  };

  const handleCTA = () => {
    console.log('CTA clicked');
  };

  return (
    <>
      <Navbar onPartnerClick={handlePartnerClick} />

      <Hero />

      <OurProcess />

      <Partner />

      <CTA onClick={handleCTA} />

      <Footer />
    </>
  );
}

export default App;