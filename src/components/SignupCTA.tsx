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
    <section id="signup" className="py-24 bg-primary relative overflow-hidden">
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

            {/* Chef hat centered above text */}
            <div className="flex justify-center">
              <ChefHat className="w-14 h-14 text-primary-foreground" />
            </div>

            <h2 className="text-4xl sm:text-5xl font-bold text-primary-foreground">
              Join the KhaanaAI Waitlist
            </h2>

            {/* Subhead reinforcing free trial */}
            <p className="text-lg text-primary-foreground/90 max-w-2xl mx-auto">
              Join below to receive our beta version completely free. No credit
              card needed.
            </p>
          </div>

          <form
            name="waitlist"
            method="POST"
            data-netlify="true"
            onSubmit={handleSubmit}
            className="max-w-md mx-auto animate-fade-in-delay"
          >
            {/* Netlify hidden input */}
            <input type="hidden" name="form-name" value="waitlist" />

            {/* Primary Discord button */}
            <div className="flex justify-center mb-3">
              <a
                href="https://discord.gg/YOUR_INVITE_CODE"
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
                  {/* discord svg here */}
                  Join our Discord
                </Button>
              </a>
            </div>

            {/* reassurance line */}
            <p className="text-sm text-primary-foreground/80 mb-10">
              Instant invite. <strong>100% Free during beta</strong>. Leave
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
                    name="email" // 👈 add this so Netlify saves the field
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
              <span className="text-sm">50+ on waitlist</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#4CAF50]" />
              <span className="text-sm">Beta launch date 10/12/2025</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#4CAF50]" />
              <span className="text-sm">100% Free Beta</span>
            </div>
          </div>

          {/* Optional micro-disclaimer (tweak or remove if not needed) */}
          <p className="text-xs text-primary-foreground/70 mt-4">
            Free beta access applies to early signups.
          </p>
        </div>
      </div>
    </section>
  );
};

export default SignupCTA;
