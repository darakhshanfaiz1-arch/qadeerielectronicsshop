import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import StoreSection from '@/components/StoreSection';

import ProductsSection from '@/components/ProductsSection';
import BrandsSection from '@/components/BrandsSection';
import WhyChooseUsSection from '@/components/WhyChooseUsSection';
import LocationSection from '@/components/LocationSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import ScrollProgress from '@/components/ScrollProgress';
import BackToTop from '@/components/BackToTop';
import LoadingScreen from '@/components/LoadingScreen';

const Index = () => {
  return (
    <div className="min-h-screen bg-background animate-fade-in">
      <LoadingScreen />
      <ScrollProgress />
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <StoreSection />

        <ProductsSection />
        <BrandsSection />
        <WhyChooseUsSection />
        <LocationSection />
        <ContactSection />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
};

export default Index;
