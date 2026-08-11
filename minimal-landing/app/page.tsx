import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import Clients from "@/components/sections/Clients";
import Community from "@/components/sections/Community";
import Stats from "@/components/sections/Stats";
import FeatureBlock from "@/components/sections/FeatureBlock";
import Testimonial from "@/components/sections/Testimonial";
import Blog from "@/components/sections/Blog";
import CtaBanner from "@/components/sections/CtaBanner";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Clients />
        <Community />
        <Stats />
        <FeatureBlock />
        <Testimonial />
        <Blog />
        <CtaBanner />
      </main>
      <Footer />
    </>
  );
}
