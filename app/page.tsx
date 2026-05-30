import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import DessertsSection from "@/components/sections/DessertsSection";
import GallerySection from "@/components/sections/GallerySection";
import FlavorsSection from "@/components/sections/FlavorsSection";
import WhyUsSection from "@/components/sections/WhyUsSection";
import InstagramCTASection from "@/components/sections/InstagramCTASection";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <DessertsSection />
        <GallerySection />
        <FlavorsSection />
        <WhyUsSection />
        <InstagramCTASection />
      </main>
      <Footer />
    </>
  );
}
