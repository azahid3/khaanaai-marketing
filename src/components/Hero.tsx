import { Button } from "@/components/ui/button";
import { ChefHat, Sparkles } from "lucide-react";
import heroFood from "@/assets/hero-food.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center gradient-hero overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-1/2 -right-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-1/4 -left-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Text content */}
          <div className="space-y-8 animate-fade-in">
            <div className="inline-flex items-center gap-2 bg-primary/20 backdrop-blur-sm px-4 py-2 rounded-full border border-primary/30">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary-foreground">
                AI-Powered Home Cooking
              </span>
            </div>

            <div className="space-y-4">
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-primary-foreground leading-tight">
                Cook Smarter with{" "}
                <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  KhaanaAI
                </span>
              </h1>
              <p className="text-lg sm:text-xl text-dark-foreground/90 max-w-lg">
                Start cooking delicious home-style meals with AI-powered recipes
                tailored to what's in your kitchen. Save money, eat better. 🌶️
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex justify-center">
                <Button
                  asChild
                  size="lg"
                  className="mx-auto h-16 w-full max-w-sm px-12 text-xl font-semibold sm:text-2xl shadow-glow"
                >
                  <a
                    href="https://khaanaai.onrender.com"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Try It Now
                  </a>
                </Button>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
                >
                  <a href="#demo-showcase">See How It Works</a>
                </Button>
              </div>
            </div>

            <div className="flex items-center gap-8 pt-4">
              <div className="text-center">
                <p className="text-3xl font-bold text-primary">500+</p>
                <p className="text-sm text-dark-foreground/70">Home-Style Recipes</p>
              </div>
              <div className="w-px h-12 bg-primary-foreground/20"></div>
              <div className="text-center">
                <p className="text-3xl font-bold text-primary">10+</p>
                <p className="text-sm text-dark-foreground/70">
                  South Asian Cuisines
                </p>
              </div>
            </div>
          </div>

          {/* Right side - Visual */}
          <div className="relative animate-fade-in-delay">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl hover-lift">
              <img
                src={heroFood}
                alt="Delicious Indian dishes including biryani, chai, and parathas"
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-dark/20 to-transparent"></div>

              {/* Floating chat bubble */}
              <div className="absolute bottom-8 left-8 right-8 bg-card/95 backdrop-blur-md rounded-2xl p-4 shadow-xl border border-primary/20">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                    <ChefHat className="w-5 h-5 text-primary-foreground" />
                  </div>
                  <div className="flex-1 space-y-2">
                    <p className="text-sm font-medium text-card-foreground">
                      KhaanaAI
                    </p>
                    <p className="text-xs text-muted-foreground">
                      I found 3 amazing recipes you can make with those
                      ingredients! How about some butter chicken? 🍛
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
