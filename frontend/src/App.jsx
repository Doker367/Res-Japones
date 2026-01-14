import { Suspense, lazy } from 'react';
import Layout from './layouts/Layout';
import HeroSection from './sections/HeroSection';
import MenuSection from './sections/MenuSection';
import OmakaseSection from './sections/OmakaseSection';
import TraditionSection from './sections/TraditionSection';
import ReviewsSection from './sections/ReviewsSection';
import LocationSection from './sections/LocationSection';
import ContactSection from './sections/ContactSection';
import ItamaeChatbot from './components/chatbot/ItamaeChatbot';

function App() {
  return (
    <Layout>
      <HeroSection />
      <MenuSection />
      <OmakaseSection />
      <TraditionSection />
      <ReviewsSection />
      <LocationSection />
      <ContactSection />
      <ItamaeChatbot />
    </Layout>
  );
}

export default App;
