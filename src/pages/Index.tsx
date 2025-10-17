import Hero from "@/components/Hero";
import Features from "@/components/Features";
import HowItWorks from "@/components/HowItWorks";
import Testimonials from "@/components/Testimonials";
import SignupCTA from "@/components/SignupCTA";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      <Features />
      <HowItWorks />
      {/* <Testimonials /> */}
      <SignupCTA />
      <Footer />
    </div>
  );
};

export default Index;
