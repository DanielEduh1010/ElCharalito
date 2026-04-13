import { LanguageProvider } from '@/contexts/LanguageContext';
import { CartProvider } from '@/contexts/CartContext';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import MenuSection from '@/components/MenuSection';
import CartSection from '@/components/CartSection';
import OrderSection from '@/components/OrderSection';
import LocationSection from '@/components/LocationSection';
import Footer from '@/components/Footer';

const Index = () => (
  <LanguageProvider>
    <CartProvider>
      <Navbar />
      <HeroSection />
      <MenuSection />
      <CartSection />
      <OrderSection />
      <LocationSection />
      <Footer />
    </CartProvider>
  </LanguageProvider>
);

export default Index;
