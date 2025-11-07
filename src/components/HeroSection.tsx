import { Button } from "@/components/ui/button";
import { Sparkles, Rocket, ChefHat, Zap, Star, Mail, CheckCircle } from "lucide-react";
import heroFood from "@/assets/hero-food.jpg";

interface HeroSectionProps {
  onEarlyAccessClick: () => void;
}

const HeroSection = ({ onEarlyAccessClick }: HeroSectionProps) => {
  return (
    <section className="relative gradient-hero overflow-hidden pt-12 pb-20 sm:pt-16 sm:pb-24">
      {/* Warm Tonal Gradient Transition - Cream to Caramel Brown - Behind content */}
      <div className="absolute bottom-0 left-0 right-0 h-[500px] gradient-transition-orange-white pointer-events-none z-0"></div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-6 lg:gap-8 items-center">
          {/* Left Content */}
          <div className="text-white space-y-4 sm:space-y-6 animate-fade-in-up">
            {/* Badge */}
            <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20">
              <Sparkles className="w-4 h-4 text-accent" />
              <span className="text-sm font-medium">AI Powered Home Cooking</span>
            </div>

            {/* Launch Badge */}
            <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-secondary/20 backdrop-blur-sm border border-secondary/30 ml-2">
              <Rocket className="w-4 h-4 text-secondary" />
              <span className="text-sm font-medium text-secondary">Full Features Launching Soon</span>
            </div>

            {/* Headline */}
            <div className="space-y-2">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight">
                Cook Smarter with{" "}
                <span className="text-gradient-khaana inline-block">KhaanaAI</span>
              </h1>
            </div>

            {/* Subheading */}
            <p className="text-base sm:text-lg md:text-xl text-white/90 max-w-xl">
              Start cooking delicious home style meals with AI powered recipes tailored to what's in your kitchen. Save money, eat better.
            </p>

            {/* Primary CTA - Sign Up */}
            <div className="pt-6 space-y-4">
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 sm:p-8 shadow-2xl">
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-white/90">
                    <Star className="w-5 h-5 text-accent animate-pulse" />
                    <span className="text-sm sm:text-base font-semibold">Join 500+ early adopters</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white leading-tight">
                    Get Early Access to Full Features
                  </h2>
                  <p className="text-white/80 text-sm sm:text-base">
                    Be the first to unlock meal planning, smart grocery lists, and nutrition tracking. <strong className="text-white">Free during beta!</strong>
                  </p>
                  <Button
                    size="lg"
                    className="w-full sm:w-auto button-enticing text-white font-bold px-8 py-6 sm:px-10 sm:py-7 text-lg sm:text-xl relative z-10 shadow-2xl hover:scale-105 transition-transform"
                    onClick={onEarlyAccessClick}
                  >
                    <Mail className="w-5 h-5 sm:w-6 sm:h-6 mr-3 inline-block" />
                    <span className="text-base sm:text-lg">Sign Up for Early Access</span>
                    <Rocket className="w-4 h-4 sm:w-5 sm:h-5 ml-3 inline-block animate-pulse" />
                  </Button>
                  <p className="text-xs sm:text-sm text-white/70 flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-accent" />
                    No credit card required • Instant access • Cancel anytime
                  </p>
                </div>
              </div>

              {/* Secondary CTA - Try Beta */}
              <div className="flex items-center gap-4">
                <div className="flex-1 h-px bg-white/20"></div>
                <span className="text-sm text-white/70">or</span>
                <div className="flex-1 h-px bg-white/20"></div>
              </div>
              <Button
                size="lg"
                variant="outline"
                className="w-full sm:w-auto button-flavorful text-white font-bold px-6 py-5 sm:px-8 sm:py-6 text-base sm:text-lg relative z-10 border-white/30 hover:bg-white/10"
                onClick={() => window.open("https://khaanaai.onrender.com", "_blank")}
              >
                <Zap className="w-4 h-4 sm:w-5 sm:h-5 mr-2 inline-block" />
                <span className="text-sm sm:text-base">Try Beta Now</span>
                <Star className="w-3 h-3 sm:w-4 sm:h-4 ml-2 inline-block animate-pulse" />
              </Button>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-4 sm:gap-6 pt-2 sm:pt-3 relative z-10">
              <div className="flex flex-col items-start">
                <div 
                  className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight"
                  style={{
                    color: 'rgba(255, 255, 255, 0.95)',
                    textShadow: '0 0 30px rgba(255, 255, 255, 0.8), 0 0 60px rgba(255, 230, 200, 0.5), 0 2px 10px rgba(255, 255, 255, 0.6), 0 0 100px rgba(255, 240, 220, 0.4), 2px 2px 4px rgba(0, 0, 0, 0.3)',
                    filter: 'drop-shadow(0 0 12px rgba(255, 255, 255, 0.8)) drop-shadow(0 2px 6px rgba(255, 230, 200, 0.5))'
                  }}
                >
                  500+
                </div>
                <div 
                  className="text-xs sm:text-sm font-medium mt-2"
                  style={{
                    color: 'rgba(255, 255, 255, 0.9)',
                    textShadow: '0 0 20px rgba(255, 255, 255, 0.7), 0 0 40px rgba(255, 240, 220, 0.4), 0 1px 4px rgba(255, 255, 255, 0.5), 1px 1px 2px rgba(0, 0, 0, 0.2)',
                    filter: 'drop-shadow(0 0 8px rgba(255, 255, 255, 0.7)) drop-shadow(0 1px 3px rgba(255, 240, 220, 0.4))'
                  }}
                >
                  Home Style Recipes
                </div>
              </div>
              <div className="flex flex-col items-start">
                <div 
                  className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight"
                  style={{
                    color: 'rgba(255, 255, 255, 0.95)',
                    textShadow: '0 0 30px rgba(255, 255, 255, 0.8), 0 0 60px rgba(255, 230, 200, 0.5), 0 2px 10px rgba(255, 255, 255, 0.6), 0 0 100px rgba(255, 240, 220, 0.4), 2px 2px 4px rgba(0, 0, 0, 0.3)',
                    filter: 'drop-shadow(0 0 12px rgba(255, 255, 255, 0.8)) drop-shadow(0 2px 6px rgba(255, 230, 200, 0.5))'
                  }}
                >
                  50+
                </div>
                <div 
                  className="text-xs sm:text-sm font-medium mt-2"
                  style={{
                    color: 'rgba(255, 255, 255, 0.9)',
                    textShadow: '0 0 20px rgba(255, 255, 255, 0.7), 0 0 40px rgba(255, 240, 220, 0.4), 0 1px 4px rgba(255, 255, 255, 0.5), 1px 1px 2px rgba(0, 0, 0, 0.2)',
                    filter: 'drop-shadow(0 0 8px rgba(255, 255, 255, 0.7)) drop-shadow(0 1px 3px rgba(255, 240, 220, 0.4))'
                  }}
                >
                  Global Cuisines
                </div>
              </div>
            </div>
          </div>

          {/* Right Content - Phone Mockup */}
          <div className="relative animate-slide-in-right">
            <div className="relative w-full max-w-md mx-auto image-container-3d">
              {/* Phone Frame */}
              <div className="relative bg-white rounded-[3rem] shadow-2xl p-3 sm:p-4 image-border-glow">
                {/* Recipe Card */}
                <div className="gradient-warm rounded-[2.5rem] overflow-hidden shadow-lg relative image-glow-effect">
                  <img
                    src={heroFood}
                    alt="Delicious biryani"
                    className="w-full h-64 sm:h-80 object-cover image-pop-effect"
                  />
                  
                  {/* Chat Bubble */}
                  <div className="absolute bottom-6 left-6 right-6 bg-white rounded-2xl shadow-xl p-4 animate-scale-in" style={{ animationDelay: "0.5s" }}>
                    <div className="flex items-start space-x-3">
                      <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0">
                        <ChefHat className="w-5 h-5 text-primary" />
                      </div>
                      <div className="flex-1">
                        <div className="font-semibold text-sm mb-1">KhaanaAI</div>
                        <p className="text-sm text-gray-700">
                          I found 3 amazing recipes you can make with those ingredients! How about some butter chicken?
                        </p>
                      </div>
                    </div>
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

export default HeroSection;
