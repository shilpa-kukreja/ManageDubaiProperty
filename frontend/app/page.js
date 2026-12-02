import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ConsultationSection from "./components/ConsultationSection";
import Services from "./components/Services";
import HowItWorks from "./components/HowItWorks";
import WhatsIncluded from "./components/WhatsIncluded";
import WhyChooseUs from "./components/WhyChooseUs";
import CTA from "./components/CTA";
import Testimonials from "./components/Testimonials";
import FAQSection from "./components/FAQSection";
import Footer from "./components/Footer";
import ImageSection from "./components/ImageSection";
import About from "./components/About";
import Marquee from "./components/Marquee";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      {/* <ConsultationSection /> */}

      <Services />
      <HowItWorks />
      <Marquee/>
      <WhyChooseUs />
      {/* <WhatsIncluded /> */}

      <FAQSection />
      <ImageSection />
      {/* <Properties/> */}
      <Testimonials />
      <CTA />
      <Footer />
    </>
  );
}
