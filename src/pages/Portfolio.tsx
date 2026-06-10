import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import PortfolioSection from "@/components/Portfolio";
import QuoteForm from "@/components/QuoteForm";
import Testimonials from "@/components/Testimonials";
import Payment from "@/components/Payment";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";
import AIChatbot from "@/components/AIChatbot";

export default function Portfolio() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <PortfolioSection />
      <QuoteForm />
      <Testimonials />
      <Payment />
      <FAQ />
      <Contact />
      <Footer />
      <FloatingActions />
      <AIChatbot />
    </div>
  );
}
