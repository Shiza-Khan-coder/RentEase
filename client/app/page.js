import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/home/Hero";
import FeaturedProperties from "@/components/home/FeaturedProperties";
import PropertyTypes from "@/components/home/PropertyTypes";
import PopularLocations from "@/components/home/PopularLocations";
import WhyRentEase from "@/components/home/WhyRentEase";
import ListPropertyCTA from "@/components/home/ListPropertyCTA";
import Footer from "@/components/layout/Footer";
import ExperienceBanner from "@/components/home/ExperienceBanner";
import MovingMarquee from "@/components/home/MovingMarquee";
import MovingHomes from "@/components/home/MovingHomes";
export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#FAF8F3]">

      <div className="relative z-10">
        <Navbar />
        <Hero />
        <MovingMarquee />
        <ExperienceBanner />
       <MovingHomes />
        <FeaturedProperties />
        <PropertyTypes />
        <PopularLocations />
        <WhyRentEase />
        <ListPropertyCTA />
        <Footer />
      </div>
    </main>
  );
}