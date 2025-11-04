import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Mail, Twitter, Facebook, Instagram, Linkedin, ChefHat, Loader2 } from "lucide-react";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email || !email.includes("@")) {
      setError("Please enter a valid email address");
      return;
    }

    setLoading(true);

    // Submit to Netlify Forms
    const formData = new URLSearchParams();
    formData.append("form-name", "waitlist");
    formData.append("email", email);
    formData.append("bot-field", ""); // Honeypot field

    try {
      const response = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: formData.toString(),
      });

      if (response.ok) {
        setLoading(false);
        setSubscribed(true);
        setTimeout(() => {
          setSubscribed(false);
          setEmail("");
        }, 3000);
      } else {
        throw new Error("Submission failed");
      }
    } catch (err) {
      setLoading(false);
      setError("Something went wrong. Please try again.");
    }
  };

  return (
    <footer className="bg-gradient-to-br from-[hsl(var(--brown-dark))] to-[hsl(var(--brown-medium))] text-white py-12 sm:py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Logo & Tagline */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center">
                <ChefHat className="w-6 h-6 text-primary" />
              </div>
              <span className="text-2xl font-bold text-gradient-khaana">
                KhaanaAI
              </span>
            </div>
            <p className="text-white/80 text-sm sm:text-base">
              Full Features Launching Soon and Your AI Cooking Companion
            </p>
          </div>

          {/* Email Signup */}
          <div className="mb-8">
            <div className="max-w-md mx-auto">
              <p className="text-center text-sm sm:text-base mb-4 text-white/90">
                Be the first to know when we launch
              </p>
              {!subscribed ? (
                <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2">
                  <Input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-primary"
                    required
                    disabled={loading}
                  />
                  <Button
                    type="submit"
                    className="bg-gradient-orange hover:shadow-glow transition-smooth whitespace-nowrap"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      <>
                        <Mail className="w-4 h-4 mr-2" />
                        Subscribe
                      </>
                    )}
                  </Button>
                </form>
              ) : (
                <div className="text-center py-3 px-4 rounded-lg bg-secondary/20 text-secondary font-semibold animate-scale-in">
                  You're subscribed! We'll notify you soon.
                </div>
              )}
              {error && (
                <p className="text-center text-sm text-red-300 mt-2">{error}</p>
              )}
            </div>
          </div>

          {/* Social Media */}
          <div className="flex justify-center space-x-4 mb-8">
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-smooth hover:scale-110"
              aria-label="Twitter"
            >
              <Twitter className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-smooth hover:scale-110"
              aria-label="Facebook"
            >
              <Facebook className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-smooth hover:scale-110"
              aria-label="Instagram"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-smooth hover:scale-110"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
          </div>

          {/* Links */}
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6 text-sm mb-6 text-white/70">
            <a href="#" className="hover:text-white transition-smooth">
              Privacy Policy
            </a>
            <span className="text-white/40">•</span>
            <a href="#" className="hover:text-white transition-smooth">
              Terms of Service
            </a>
            <span className="text-white/40">•</span>
            <a href="#" className="hover:text-white transition-smooth">
              Contact
            </a>
            <span className="text-white/40">•</span>
            <a
              href="https://khaanaai.onrender.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[hsl(var(--primary-light))] transition-smooth font-semibold"
            >
              Try Beta
            </a>
          </div>

          {/* Copyright */}
          <div className="text-center text-sm text-white/60">
            © {new Date().getFullYear()} KhaanaAI. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
