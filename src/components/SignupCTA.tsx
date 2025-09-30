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
        description: "We'll notify you when KhaanaAI launches. Get ready to cook!",
      });
      setEmail("");
    }
  };

  return (
    <section className="py-24 bg-primary relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/20 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          <div className="space-y-4 animate-fade-in">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary-foreground/10 backdrop-blur-sm mb-4">
              <ChefHat className="w-10 h-10 text-primary-foreground" />
            </div>
            
            <h2 className="text-4xl sm:text-5xl font-bold text-primary-foreground">
              Join the KhaanaAI Waitlist
            </h2>
            
            <p className="text-lg text-primary-foreground/90 max-w-2xl mx-auto">
              Be among the first to cook smarter, save money, and eat better. Early access launching soon! 🚀
            </p>
          </div>

          <form onSubmit={handleSubmit} className="max-w-md mx-auto animate-fade-in-delay">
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
            <p className="text-sm text-primary-foreground/70 mt-4">
              Free to join. No credit card required. Unsubscribe anytime.
            </p>
          </form>

          <div className="flex flex-wrap justify-center gap-6 pt-8 text-primary-foreground/80">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-highlight"></div>
              <span className="text-sm">10,000+ on waitlist</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-highlight"></div>
              <span className="text-sm">Launching Q2 2025</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-highlight"></div>
              <span className="text-sm">100% Free Beta</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SignupCTA;
