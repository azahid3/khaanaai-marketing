import { useState, useEffect } from "react";
import HeroSection from "@/components/HeroSection";
import HowItWorks from "@/components/HowItWorks";
import ValueProposition from "@/components/ValueProposition";
import Features from "@/components/Features";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";
import EmailSignupModal from "@/components/EmailSignupModal";

const Index = () => {
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [hasAutoShown, setHasAutoShown] = useState(false);

  useEffect(() => {
    // Smooth scroll behavior
    document.documentElement.style.scrollBehavior = "smooth";
  }, []);

  useEffect(() => {
    // Auto-popup modal after 20 seconds (only once)
    if (!hasAutoShown && !showEmailModal) {
      const timer = setTimeout(() => {
        setShowEmailModal(true);
        setHasAutoShown(true);
      }, 20000); // 20 seconds

      return () => clearTimeout(timer);
    }
  }, [hasAutoShown, showEmailModal]);

  const handleEarlyAccessClick = () => {
    setShowEmailModal(true);
  };

  const handleCloseModal = () => {
    setShowEmailModal(false);
    setHasAutoShown(true); // Prevent auto-showing again after user closes it
  };

  return (
    <div className="min-h-screen bg-white">
      <HeroSection onEarlyAccessClick={handleEarlyAccessClick} />
      <ValueProposition onEarlyAccessClick={handleEarlyAccessClick} />
      <HowItWorks />
      <Features onEarlyAccessClick={handleEarlyAccessClick} />
      <Testimonials />
      <Footer />
      <EmailSignupModal isOpen={showEmailModal} onClose={handleCloseModal} />
    </div>
  );
};

export default Index;
