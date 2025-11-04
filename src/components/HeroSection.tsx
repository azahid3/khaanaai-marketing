import { Button } from "@/components/ui/button";
import { Sparkles, Rocket, ChefHat, Zap, Star } from "lucide-react";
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

            {/* Small Launch Text */}
            <p className="text-sm text-white/70">
              Beta available now. Full features launching soon!
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button
                size="lg"
                className="button-enticing text-white font-bold px-6 py-5 sm:px-8 sm:py-6 text-base sm:text-lg relative z-10"
                onClick={() => window.open("https://khaanaai.onrender.com", "_blank")}
              >
                <Zap className="w-4 h-4 sm:w-5 sm:h-5 mr-2 inline-block" />
                <span className="text-sm sm:text-base">Try Beta Now</span>
                <Star className="w-3 h-3 sm:w-4 sm:h-4 ml-2 inline-block animate-pulse" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="button-flavorful text-white font-bold px-6 py-5 sm:px-8 sm:py-6 text-base sm:text-lg relative z-10"
                onClick={onEarlyAccessClick}
              >
                <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 mr-2 inline-block" />
                <span className="text-sm sm:text-base">Sign Up for Early Access</span>
                <Rocket className="w-3 h-3 sm:w-4 sm:h-4 ml-2 inline-block" />
              </Button>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-4 sm:gap-6 pt-2 sm:pt-3 relative z-10">
              <div className="flex flex-col items-start">
                <div 
                  className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight"
                  style={{
                    color: '#FFFFFF',
                    textShadow: '0 0 30px rgba(255, 255, 255, 0.8), 0 0 60px rgba(255, 230, 200, 0.5), 0 2px 10px rgba(255, 255, 255, 0.6), 0 0 100px rgba(255, 240, 220, 0.4)',
                    filter: 'drop-shadow(0 0 12px rgba(255, 255, 255, 0.8)) drop-shadow(0 2px 6px rgba(255, 230, 200, 0.5))'
                  }}
                >
                  500+
                </div>
                <div 
                  className="text-xs sm:text-sm font-medium mt-2"
                  style={{
                    color: '#FFFFFF',
                    textShadow: '0 0 20px rgba(255, 255, 255, 0.7), 0 0 40px rgba(255, 240, 220, 0.4), 0 1px 4px rgba(255, 255, 255, 0.5)',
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
                    color: '#FFFFFF',
                    textShadow: '0 0 30px rgba(255, 255, 255, 0.8), 0 0 60px rgba(255, 230, 200, 0.5), 0 2px 10px rgba(255, 255, 255, 0.6), 0 0 100px rgba(255, 240, 220, 0.4)',
                    filter: 'drop-shadow(0 0 12px rgba(255, 255, 255, 0.8)) drop-shadow(0 2px 6px rgba(255, 230, 200, 0.5))'
                  }}
                >
                  50+
                </div>
                <div 
                  className="text-xs sm:text-sm font-medium mt-2"
                  style={{
                    color: '#FFFFFF',
                    textShadow: '0 0 20px rgba(255, 255, 255, 0.7), 0 0 40px rgba(255, 240, 220, 0.4), 0 1px 4px rgba(255, 255, 255, 0.5)',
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
