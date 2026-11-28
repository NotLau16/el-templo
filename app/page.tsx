import { CartProvider } from "@/components/CartProvider";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import MenuSection from "@/components/MenuSection";
import CartDrawer from "@/components/CartDrawer";
import TrasnocheSection from "@/components/TrasnocheSection";
import ReviewsSection from "@/components/ReviewsSection";
import LocationSection from "@/components/LocationSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <CartProvider>
      <Navbar />
      <main>
        <Hero />
        <MenuSection />
        <TrasnocheSection />
        <ReviewsSection />
        <LocationSection />
      </main>
      <Footer />
      <CartDrawer />
    </CartProvider>
  );
}
