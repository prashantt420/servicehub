
import WhyServiceHub from "@/components/WhyServiceHub";
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import ServiceSection from '@/components/ServiceSection';
import HowItWorks from '@/components/HowItWorks';
import FAQSection from "@/components/FaqSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <WhyServiceHub />
      <HowItWorks />
      <ServiceSection />
      <FAQSection />
      <CTASection />
      <Footer />
    </>
  );
}
