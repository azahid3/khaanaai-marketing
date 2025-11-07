import { useState } from "react";
import { X, Mail, Loader2, CheckCircle, Rocket, ChefHat } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface EmailSignupModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const EmailSignupModal = ({ isOpen, onClose }: EmailSignupModalProps) => {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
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
    formData.append("name", name);
    formData.append("email", email);
    formData.append("bot-field", ""); // Honeypot field

    try {
      // Check if we're in development (localhost)
      const isDevelopment = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
      
      if (isDevelopment) {
        // In development, simulate success (Netlify Forms only work when deployed)
        console.log("Development mode: Simulating form submission");
        console.log("Form data:", { name, email });
        setLoading(false);
        setSuccess(true);
        setTimeout(() => {
          onClose();
          setSuccess(false);
          setEmail("");
          setName("");
        }, 2000);
        return;
      }

      // Production: Submit to Netlify Forms
      const response = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: formData.toString(),
      });

      if (response.ok) {
        setLoading(false);
        setSuccess(true);
        setTimeout(() => {
          onClose();
          setSuccess(false);
          setEmail("");
          setName("");
        }, 2000);
      } else {
        const errorText = await response.text();
        console.error("Form submission error:", errorText);
        throw new Error(`Submission failed: ${response.status}`);
      }
    } catch (err) {
      setLoading(false);
      console.error("Form submission error:", err);
      setError("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl p-6 sm:p-8 animate-scale-in">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-lg hover:bg-gray-100 transition-smooth"
        >
          <X className="w-5 h-5 text-gray-500" />
        </button>

        {!success ? (
          <>
            {/* Header */}
            <div className="text-center mb-6">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-orange flex items-center justify-center shadow-lg">
                <ChefHat className="w-8 h-8 text-primary drop-shadow-lg" />
              </div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/10 border border-secondary/20 mb-3">
                <Rocket className="w-4 h-4 text-secondary" />
                <span className="text-xs font-semibold text-secondary">Join 500+ Early Adopters</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">
                Get Early Access to Full Features
              </h2>
              <p className="text-muted-foreground mb-4">
                Unlock meal planning, smart grocery lists, and nutrition tracking. <strong className="text-foreground">100% free during beta!</strong>
              </p>
              <div className="flex flex-wrap justify-center gap-3 text-xs text-muted-foreground">
                <div className="flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4 text-secondary" />
                  <span>No credit card</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4 text-secondary" />
                  <span>Instant access</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4 text-secondary" />
                  <span>Cancel anytime</span>
                </div>
              </div>
            </div>

            {/* Form */}
            <form 
              name="waitlist" 
              data-netlify="true" 
              netlify-honeypot="bot-field"
              onSubmit={handleSubmit} 
              className="space-y-4"
            >
              {/* Honeypot field (hidden) */}
              <input type="hidden" name="form-name" value="waitlist" />
              <input type="hidden" name="bot-field" />
              
              <div className="space-y-2">
                <Label htmlFor="name" className="text-sm font-medium">
                  Name (Optional)
                </Label>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm font-medium">
                  Email Address *
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full"
                  required
                />
              </div>

              {error && (
                <p className="text-sm text-destructive">{error}</p>
              )}

              <button
                type="submit"
                className="w-full glass-orange-button font-bold text-lg py-6 rounded-lg transition-smooth hover:scale-105 shadow-lg"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>
                    <Rocket className="w-5 h-5 mr-2 inline-block" />
                    Get Early Access Now
                  </>
                )}
              </button>
            </form>

            <p className="text-xs text-center text-muted-foreground mt-4">
              By signing up, you agree to receive updates about KhaanaAI.
            </p>
          </>
        ) : (
          <div className="text-center py-8">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-secondary flex items-center justify-center">
              <CheckCircle className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-2">
              You're on the list!
            </h3>
            <p className="text-muted-foreground">
              We'll notify you as soon as we launch.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default EmailSignupModal;
