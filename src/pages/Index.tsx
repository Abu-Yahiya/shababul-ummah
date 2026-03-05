import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ActivitiesSection from "@/components/ActivitiesSection";
import EventsSection from "@/components/EventsSection";
import GallerySection from "@/components/GallerySection";
import DonationSection from "@/components/DonationSection";
import Footer from "@/components/Footer";

const Index = () => (
  <div className="min-h-screen flex flex-col">
    <Navbar />
    <main className="flex-1 pb-16 md:pb-0">
      <HeroSection />
      <ActivitiesSection />
      <EventsSection />
      <GallerySection />
      <DonationSection />
    </main>
    <Footer />
  </div>
);

export default Index;
