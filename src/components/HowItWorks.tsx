import { MessageSquare, Sparkles, ChefHat } from "lucide-react";

const steps = [
  {
    icon: MessageSquare,
    title: "Ask KhaanaAI",
    description:
      "Just tell us what ingredients you have or what you're craving.",
    color: "bg-primary",
    iconColor: "text-primary-foreground",
  },
  {
    icon: Sparkles,
    title: "Get Recipe Instantly",
    description:
      "AI generates a personalized desi recipe with step-by-step instructions.",
    color: "bg-accent",
    iconColor: "text-accent-foreground",
  },
  {
    icon: ChefHat,
    title: "Cook & Share",
    description:
      "Follow along and create restaurant-quality food at home. Tag us! 📸",
    color: "bg-highlight",
    iconColor: "text-highlight-foreground",
  },
];

const HowItWorks = () => {
  return (
    <section className="py-24 bg-card relative overflow-hidden">
      {/* Decorative shappes */}
      <div className="absolute top-20 right-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center space-y-4 mb-16 animate-fade-in">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground">
            How It Works
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            From ingredients to delicious meal in 3 simple steps
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {steps.map((step, index) => (
            <div key={index} className="relative group">
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-16 left-1/2 w-full h-0.5 bg-gradient-to-r from-primary/50 to-accent/50 -z-10"></div>
              )}

              <div className="text-center space-y-4">
                {/* Icon circle */}
                <div
                  className={`w-32 h-32 rounded-full ${step.color} mx-auto flex items-center justify-center shadow-glow group-hover:scale-110 transition-transform`}
                >
                  <step.icon className={`w-16 h-16 ${step.iconColor}`} />
                </div>

                {/* Step number */}
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-muted text-muted-foreground font-bold">
                  {index + 1}
                </div>

                {/* Content */}
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold text-foreground">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground">{step.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
