import { Flame, Mic, Camera, MessageSquare } from "lucide-react";

interface ValuePropositionProps {
  onEarlyAccessClick: () => void;
}

const ValueProposition = ({ onEarlyAccessClick }: ValuePropositionProps) => {
  return (
    <section className="relative pt-4 pb-12 sm:pt-6 sm:pb-16">
      <div className="relative bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Badge */}
          <div className="text-center mb-8 animate-fade-in-up">
            <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-secondary text-white font-semibold text-sm">
              <Flame className="w-4 h-4" />
              <span>MEET KHAANA AI</span>
            </div>
          </div>

          {/* Headline */}
          <div className="text-center mb-6 sm:mb-8 space-y-2 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              <span className="text-secondary">Plan</span> Effortlessly.
            </h2>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              <span className="text-secondary">Cook</span> Intuitively.
            </h2>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              <span className="text-secondary">Shop</span> Intelligently.
            </h2>
          </div>

          {/* Subheading */}
          <div className="text-center mb-12 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
              Achieve your cooking goals faster with KhaanaAI. AI powered recipes and smart planning help you stay on track and cook better, saving time and reducing waste. Over 250,000 meals created so far.
            </p>
          </div>

          {/* Phone Mockup Placeholder */}
          <div className="relative animate-scale-in" style={{ animationDelay: "0.3s" }}>
            <div className="relative w-full max-w-sm mx-auto image-container-3d animate-swing-forward">
              <div className="relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-[3rem] shadow-2xl p-3 image-border-glow">
                <div className="bg-white rounded-[2.5rem] overflow-hidden image-glow-effect">
                  {/* Phone Screen Content */}
                  <div className="p-6 space-y-6">
                    {/* Welcome Header */}
                    <div className="text-center space-y-2 pt-4">
                      <h3 className="text-2xl font-bold text-foreground">Welcome Back!</h3>
                      <p className="text-muted-foreground">What do you want to cook today?</p>
                    </div>

                    {/* Input Options */}
                    <div className="grid grid-cols-3 gap-4 py-8">
                      <div className="flex flex-col items-center space-y-2 group cursor-pointer">
                        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:shadow-xl group-hover:shadow-primary/30">
                          <Mic className="w-8 h-8 text-white" />
                        </div>
                      </div>
                      <div className="flex flex-col items-center space-y-2 group cursor-pointer">
                        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-accent to-accent/80 flex items-center justify-center shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:shadow-xl group-hover:shadow-accent/30">
                          <Camera className="w-8 h-8 text-white" />
                        </div>
                      </div>
                      <div className="flex flex-col items-center space-y-2 group cursor-pointer">
                        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-secondary to-secondary/80 flex items-center justify-center shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:shadow-xl group-hover:shadow-secondary/30">
                          <MessageSquare className="w-8 h-8 text-white" />
                        </div>
                      </div>
                    </div>

                    {/* Quick Suggestions */}
                    <div className="space-y-3">
                      <p className="text-sm font-semibold text-muted-foreground">Quick Suggestions</p>
                      <div className="space-y-2">
                        <div className="p-3 rounded-xl bg-gradient-to-r from-primary/5 to-primary/10 border border-primary/20 text-sm transition-all duration-300 hover:shadow-md hover:scale-[1.02] hover:border-primary/40 cursor-pointer">
                          "What can I make with chicken?"
                        </div>
                        <div className="p-3 rounded-xl bg-gradient-to-r from-accent/5 to-accent/10 border border-accent/20 text-sm transition-all duration-300 hover:shadow-md hover:scale-[1.02] hover:border-accent/40 cursor-pointer">
                          "Show me healthy breakfast ideas"
                        </div>
                        <div className="p-3 rounded-xl bg-gradient-to-r from-secondary/5 to-secondary/10 border border-secondary/20 text-sm transition-all duration-300 hover:shadow-md hover:scale-[1.02] hover:border-secondary/40 cursor-pointer">
                          "I have 30 minutes to cook"
                        </div>
                      </div>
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

export default ValueProposition;

