import { useEffect, useRef, useState } from "react";
import {
  ChefHat,
  MessageSquare,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import mvpDemo from "@/assets/mvp-demo.png";

const steps = [
  {
    icon: MessageSquare,
    title: "Ask KhaanaAI",
    description: "Just tell us what ingredients you have or what you're craving.",
    color: "bg-primary",
    iconColor: "text-primary-foreground",
  },
  {
    icon: Sparkles,
    title: "Get Recipe Instantly",
    description: "AI generates a personalized desi recipe with step-by-step instructions.",
    color: "bg-accent",
    iconColor: "text-accent-foreground",
  },
  {
    icon: ChefHat,
    title: "Cook & Share",
    description: "Follow along and create restaurant-quality food at home. Tag us! 📸",
    color: "bg-highlight",
    iconColor: "text-highlight-foreground",
  },
];

const stats = [
  {
    value: 70,
    label: "of Gen Z lack basic cooking skills",
    suffix: "%",
    problem: "Daily life alone is a struggle",
  },
  {
    value: 69,
    label: "have thrown out a meal gone wrong",
    suffix: "%",
    problem: "Time, money, and food are wasted",
  },
  {
    value: 20,
    label: "Gen Z spends on food annually",
    suffix: "k",
    problem: "Eating out adds up fast",
  },
];

const AnimatedStat = ({
  value,
  label,
  suffix,
  problem,
  isActive,
}: {
  value: number;
  label: string;
  suffix: string;
  problem: string;
  isActive: boolean;
}) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isActive) {
      setCount(0);
      return;
    }

    const duration = 2100;
    const frames = 80;
    const increment = value / frames;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / frames);

    return () => clearInterval(timer);
  }, [value, isActive]);

  return (
    <div className="text-center p-6 rounded-2xl bg-card/50 backdrop-blur-sm border border-primary/10 hover:border-primary/30 transition-all hover:scale-105">
      <div className="flex items-center justify-center gap-2 mb-2">
        {suffix === "k" && <span className="text-3xl font-bold text-primary">$</span>}
        <span className="text-5xl font-bold text-primary">{count}</span>
        <span className="text-3xl font-bold text-primary">{suffix}</span>
      </div>
      <p className="text-sm text-muted-foreground mb-3">{label}</p>
      <p className="text-base font-semibold text-destructive">{problem}</p>
    </div>
  );
};

const HowItWorks = () => {
  const statsRef = useRef<HTMLDivElement | null>(null);
  const [statsActive, setStatsActive] = useState(false);

  useEffect(() => {
    const target = statsRef.current;
    if (!target) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setStatsActive(true);
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Stats Section */}
      <section
        id="how-it-works"
        className="py-16 bg-background relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-card/50 to-transparent"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center space-y-4 mb-12 animate-fade-in">
            <div className="inline-flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full">
              <TrendingUp className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">Gen Z Food Stats</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
              You're Not Alone in the Kitchen
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Most Gen Z wants to cook better, but struggles with where to start
            </p>
          </div>

          <div
            ref={statsRef}
            className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto"
          >
            {stats.map((stat, index) => (
              <AnimatedStat
                key={index}
                {...stat}
                isActive={statsActive}
              />
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-24 bg-card relative overflow-hidden">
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
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-16 left-1/2 w-full h-0.5 bg-gradient-to-r from-primary/50 to-accent/50 -z-10"></div>
                )}

                <div className="text-center space-y-4">
                  <div
                    className={`w-32 h-32 rounded-full ${step.color} mx-auto flex items-center justify-center shadow-glow group-hover:scale-110 transition-transform`}
                  >
                    <step.icon className={`w-16 h-16 ${step.iconColor}`} />
                  </div>

                  <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-muted text-muted-foreground font-bold">
                    {index + 1}
                  </div>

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

      {/* MVP Showcase with Red Background */}
      <section
        id="demo-showcase"
        className="py-24 gradient-demo relative overflow-hidden"
      >
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-pulse"></div>
          <div
            className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-accent/10 rounded-full blur-3xl animate-pulse"
            style={{ animationDelay: "1s" }}
          ></div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center space-y-4 mb-12 animate-fade-in">
            <div className="inline-flex items-center gap-2 bg-primary/20 backdrop-blur-sm px-4 py-2 rounded-full border border-primary/30">
              <Sparkles className="w-4 h-4 text-white" />
              <span className="text-sm font-medium text-white">Real Output</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold text-white">
              See KhaanaAI in Action
            </h2>
            <p className="text-lg text-white/90 max-w-2xl mx-auto">
              Ask for Haleem, snap your pantry, get exact proportions for 3 people.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <div className="animate-fade-in">
              <div className="rounded-3xl overflow-hidden shadow-glow border border-white/20 hover:scale-[1.02] transition-transform duration-300">
                <img
                  src={mvpDemo}
                  alt="KhaanaAI recipe output showing Butter Chicken (Murgh Makhani) with detailed ingredients and cooking instructions"
                  className="w-full h-auto"
                />
              </div>
            </div>

            <div className="space-y-6 animate-fade-in">
              <div className="space-y-4">
                <h3 className="text-3xl font-bold text-white">
                  Chat Your Way to Better Meals
                </h3>
                <p className="text-white/80 text-lg">
                  No complicated forms. Ask naturally, snap your pantry, and KhaanaAI cooks up a plan.
                </p>
              </div>

              <div className="space-y-4">
                {[
                  { emoji: "💬", text: "Natural conversation — talk like you text and ask follow up questions" },
                  { emoji: "🌶️", text: "Authentic desi recipes — no compromises" },
                  { emoji: "📸", text: "Snap your pantry — get recipe ideas" },
                  { emoji: "👨‍🍳", text: "Ask away — your own personal cooking coach!" },
                ].map((feature, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 p-4 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-colors"
                  >
                    <span className="text-2xl flex-shrink-0">{feature.emoji}</span>
                    <span className="text-white">{feature.text}</span>
                  </div>
                ))}
              </div>

              <a
                href="#signup"
                className="inline-flex px-8 py-4 bg-primary hover:bg-primary/90 text-white font-semibold rounded-full transition-colors shadow-lg hover:shadow-xl"
              >
                Sign up for early access!
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default HowItWorks;
