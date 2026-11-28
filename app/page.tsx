import { CartProvider } from "@/components/CartProvider";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import MenuSection from "@/components/MenuSection";
import CartDrawer from "@/components/CartDrawer";
import TrasnocheSection from "@/components/TrasnocheSection";
import ReviewsSection from "@/components/ReviewsSection";
import LocationSection from "@/components/LocationSection";
import RedesSection from "@/components/RedesSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <CartProvider>
      <Navbar />
      <main className="relative z-0 isolate pt-16">
        <Hero />
        <MenuSection />
        <TrasnocheSection />
        <ReviewsSection />
        <LocationSection />
        <RedesSection />
      </main>
      <Footer />
      <CartDrawer />
    </CartProvider>
  );
}
