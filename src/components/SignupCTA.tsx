import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ChefHat, Mail } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const SignupCTA = () => {
  const [email, setEmail] = useState("");
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      toast({
        title: "You're on the list! 🎉",
        description:
          "We'll notify you when KhaanaAI launches. Get ready to cook!",
      });
      setEmail("");
    }
  };

  return (
    <section className="py-24 bg-primary relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/20 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          <div className="space-y-4 animate-fade-in">
            {/* NEW: free beta badge (adjust copy here) */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-foreground/10 border border-primary-foreground/20 text-primary-foreground text-sm font-medium">
              <span className="inline-block w-2 h-2 rounded-full bg-[#4CAF50]" />
              100% Free Beta for Early Signups
            </div>

            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary-foreground/10 backdrop-blur-sm mb-4">
              <ChefHat className="w-10 h-10 text-primary-foreground" />
            </div>

            <h2 className="text-4xl sm:text-5xl font-bold text-primary-foreground">
              Join the KhaanaAI Waitlist
            </h2>

            {/* NEW: subhead reinforcing “free trial” (tweak copy here) */}
            <p className="text-lg text-primary-foreground/90 max-w-2xl mx-auto">
             Join below to receive our beta version completely free. No credit card needed.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="max-w-md mx-auto animate-fade-in-delay"
          >
            {/* Primary Discord button */}
            <div className="flex justify-center mb-3">
              <a
                href="https://discord.gg/YOUR_INVITE_CODE" // replace with your real invite link
                target="_blank"
                rel="noopener noreferrer"
                className="w-full"
              >
                <Button
                  type="button"
                  variant="secondary"
                  size="lg"
                  className="w-full h-16 px-10 text-lg font-bold flex items-center justify-center gap-3 bg-[#5865F2] hover:bg-[#4752C4] text-white shadow-lg"
                  aria-label="Join our Discord (free beta access)"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 245 240"
                    className="w-7 h-7"
                  >
                    <path
                      fill="currentColor"
                      d="M104.4 104.8c-5.7 0-10.2 5-10.2 11.1s4.6 11.1 10.2 11.1c5.7 0 10.2-5 10.2-11.1.1-6.1-4.5-11.1-10.2-11.1zm36.2 0c-5.7 0-10.2 5-10.2 11.1s4.6 11.1 10.2 11.1c5.7 0 10.2-5 10.2-11.1s-4.5-11.1-10.2-11.1z"
                    />
                    <path
                      fill="currentColor"
                      d="M189.5 20h-134C24.3 20 10 34.4 10 52.6v134.9c0 18.2 14.3 32.6 32.5 32.6h113.6l-5.3-18.3 12.8 11.8 12.1 11.1 21.6 19V52.6c0-18.2-14.3-32.6-32.5-32.6zM162 161s-5.3-6.3-9.7-11.9c19.3-5.4 26.6-17.4 26.6-17.4-6 3.9-11.8 6.6-17 8.5-7.4 3.1-14.5 5.2-21.4 6.4-14.1 2.6-27 1.9-38.1-0.1-8.4-1.6-15.7-3.9-21.7-6.4-3.4-1.3-7.1-2.9-10.8-5.1-0.4-0.3-0.8-0.5-1.2-0.8-0.3-0.2-0.5-0.3-0.8-0.5-0.8-0.5-1.3-0.9-1.3-0.9s7.1 11.9 25.9 17.4c-4.4 5.6-9.8 12.1-9.8 12.1-32.3-1-44.6-22.2-44.6-22.2 0-47.1 21.1-85.3 21.1-85.3 21.1-15.8 41.1-15.3 41.1-15.3l1.5 1.8c-26.4 7.6-38.6 19.2-38.6 19.2s3.2-1.8 8.6-4.3c15.6-6.9 27.9-8.8 33-9.3 0.9-0.1 1.6-0.3 2.5-0.3 9-1.2 19.2-1.5 29.6-0.3 14 1.6 28.9 5.6 44.1 13.9 0 0-11.6-11-36.8-18.6l2.1-2.4s20-0.5 41.1 15.3c0 0 21.1 38.2 21.1 85.3 0 0-12.3 21.2-44.7 22.2z"
                    />
                  </svg>
                  Join our Discord
                </Button>
              </a>
            </div>

            {/* NEW: reassurance line under Discord */}
            <p className="text-sm text-primary-foreground/80 mb-10">
              Instant invite. <strong> 100% Free during beta</strong>. Leave
              anytime.
            </p>

            {/* Secondary Email option */}
            <div className="mt-6 text-center">
              <p className="text-primary-foreground/80 mb-6">
                Don’t have Discord? Sign up with your email below to receive
                updates:
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1 relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    type="email"
                    placeholder="your.email@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="pl-12 h-14 bg-card border-2 border-primary-foreground/20 focus:border-accent text-card-foreground placeholder:text-muted-foreground"
                  />
                </div>
                <Button
                  type="submit"
                  variant="secondary"
                  size="lg"
                  className="h-14 px-8 font-semibold"
                >
                  Get Early Access
                </Button>
              </div>
            </div>
          </form>

          <div className="flex flex-wrap justify-center gap-6 pt-8 text-primary-foreground/80">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#4CAF50]" />
              <span className="text-sm">10,000+ on waitlist</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#4CAF50]" />
              <span className="text-sm">Launching Q2 2025</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#4CAF50]" />
              <span className="text-sm">100% Free Beta</span>
            </div>
          </div>

          {/* Optional micro-disclaimer (tweak or remove if not needed) */}
          <p className="text-xs text-primary-foreground/70 mt-4">
            Free beta access applies to early signups. Limited-time offer.
          </p>
        </div>
      </div>
    </section>
  );
};

export default SignupCTA;
