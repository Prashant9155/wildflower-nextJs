import './App.css';
import CallToAction from './components/CallToAction';
import FAQSection from './components/FAQSection';
import FeaturesGrid from './components/FeaturesGrid';
import Footer from './components/Footer';
import Hero from './components/Hero';
import MissionShowcase from './components/MissionShowcase';
import PlatformShowcase from './components/PlatformShowcase';
import SustainabilityInsights from './components/SustainabilityInsights';
import TrustedFrameworks from './components/TrustedFrameworks';


function App() {
  return (
    <div className="">
      <Hero />
      <PlatformShowcase />
      <MissionShowcase />
      <FeaturesGrid />
      <TrustedFrameworks />
      <SustainabilityInsights />
      <FAQSection />
      <CallToAction />
      <Footer />
    </div>
  );
}

export default App;
