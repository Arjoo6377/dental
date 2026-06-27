import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustBadges from './components/TrustBadges';
import WhyChooseUs from './components/WhyChooseUs';
import Services from './components/Services';
import ServiceDetails from './components/ServiceDetails';
import BeforeAfter from './components/BeforeAfter';
import Testimonials from './components/Testimonials';
import Gallery from './components/Gallery';
import HowItWorks from './components/HowItWorks';
import Doctors from './components/Doctors';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppFloat from './components/WhatsAppFloat';
import LocalBusinessSchema from './components/LocalBusinessSchema';

export default function App() {
  return (
    <>
      <LocalBusinessSchema />
      <Navbar />
      <main>
        <Hero />
        <TrustBadges />
        <WhyChooseUs />
        <Services />
        <ServiceDetails />
        <BeforeAfter />
        <Testimonials />
        <Gallery />
        <HowItWorks />
        <Doctors />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
