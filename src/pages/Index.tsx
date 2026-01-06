import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import AboutSection from "@/components/AboutSection";
import IndustriesSection from "@/components/IndustriesSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>PhoenixAI Solutions | Digital Transformation & IT Services</title>
        <meta 
          name="description" 
          content="PhoenixAI Solutions delivers world-class IT services including AI, cloud computing, custom development, and digital transformation consulting for global enterprises." 
        />
        <meta name="keywords" content="IT services, digital transformation, AI solutions, cloud computing, cybersecurity, software development" />
      </Helmet>
      
      <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
        <Navbar />
        <main>
          <HeroSection />
          <ServicesSection />
          <AboutSection />
          <IndustriesSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Index;
