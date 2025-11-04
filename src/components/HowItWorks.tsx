import { MessageCircle, Sparkles, ChefHat } from "lucide-react";

const HowItWorks = () => {
  const steps = [
    {
      number: 1,
      icon: MessageCircle,
      title: "Ask KhaanaAI",
      description: "Just tell us what ingredients you have or what you're craving.",
      color: "bg-primary",
    },
    {
      number: 2,
      icon: Sparkles,
      title: "Get Recipe Instantly",
      description: "AI generates a personalized recipe with step by step instructions.",
      color: "bg-accent",
    },
    {
      number: 3,
      icon: ChefHat,
      title: "Cook & Share",
      description: "Follow along and create restaurant quality food at home. Tag us!",
      color: "bg-secondary",
    },
  ];

  return (
    <section className="py-16 sm:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 sm:mb-16 animate-fade-in-up">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
            How It Works
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
            From ingredients to delicious meal in 3 simple steps
          </p>
        </div>

        {/* Steps */}
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 md:gap-4 relative">
            {/* Connection Lines - Desktop Only */}
            <div className="hidden md:block absolute top-20 left-0 right-0 h-0.5 bg-gradient-to-r from-primary via-accent to-secondary" style={{ top: "80px", left: "15%", right: "15%", width: "70%" }} />

            {steps.map((step, index) => (
              <div
                key={step.number}
                className="relative animate-fade-in-up"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                {/* Icon Circle */}
                <div className={`w-20 h-20 sm:w-24 sm:h-24 mx-auto ${step.color} rounded-full flex items-center justify-center mb-6 shadow-lg transition-smooth hover-scale-102`}>
                  <step.icon className="w-10 h-10 sm:w-12 sm:h-12 text-white" />
                </div>

                {/* Number Badge */}
                <div className="w-10 h-10 mx-auto mb-4 rounded-full bg-muted flex items-center justify-center">
                  <span className="text-lg font-bold text-foreground">{step.number}</span>
                </div>

                {/* Content */}
                <div className="text-center">
                  <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-3">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;

