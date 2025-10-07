import Footer from "@/components/Footer";
import HairCareSection from "@/components/HairCareSection";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import MakeupSection from "@/components/MakeupSection";
import PerfumariaSection from "@/components/PerfumariaSection";
import SkincareSection from "@/components/SkincareSection";

export default function Home() {
  return (
    <main>
      <Header />
      <HeroSection />
      <SkincareSection />
      <PerfumariaSection />
      <MakeupSection />
      <HairCareSection />

      <Footer />
    </main>
  );
}
