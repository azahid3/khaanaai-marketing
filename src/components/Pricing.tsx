import { useState } from "react";
import { Check, Sparkles, Rocket, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

interface PricingProps {
  onEarlyAccessClick: () => void;
}

const Pricing = ({ onEarlyAccessClick }: PricingProps) => {
  const [isYearly, setIsYearly] = useState(false);

  const monthlyPrice = 20;
  const yearlyPrice = 100;
  const monthlyEquivalent = (yearlyPrice / 12).toFixed(2);
  const savings = ((monthlyPrice * 12) - yearlyPrice).toFixed(0);

  const features = [
    "AI-powered recipe generation",
    "Meal planning & nutrition tracking",
    "Smart grocery list suggestions",
    "Unlimited recipe requests",
    "Voice, text & image input",
    "Personalized meal recommendations",
    "Macro & calorie tracking",
    "Export shopping lists",
  ];

  return (
    <section className="py-16 sm:py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/10 border border-secondary/20 mb-4">
            <Sparkles className="w-4 h-4 text-secondary" />
            <span className="text-sm font-semibold text-secondary">Simple, Transparent Pricing</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
            Choose Your Plan
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Start cooking smarter today. All plans include full access to KhaanaAI's features.
          </p>

          {/* Toggle */}
          <div className="flex items-center justify-center gap-4 mb-8">
            <span className={`text-sm font-medium ${!isYearly ? "text-foreground" : "text-muted-foreground"}`}>
              Monthly
            </span>
            <button
              onClick={() => setIsYearly(!isYearly)}
              className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 ${
                isYearly ? "bg-secondary" : "bg-gray-300"
              }`}
            >
              <span
                className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${
                  isYearly ? "translate-x-7" : "translate-x-1"
                }`}
              />
            </button>
            <span className={`text-sm font-medium ${isYearly ? "text-foreground" : "text-muted-foreground"}`}>
              Yearly
            </span>
            {isYearly && (
              <span className="ml-2 px-3 py-1 rounded-full bg-secondary/20 border border-secondary/30 text-sm font-semibold text-secondary">
                Save ${savings}/year
              </span>
            )}
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="max-w-5xl mx-auto">
          <div className={`grid gap-6 lg:gap-8 ${isYearly ? "md:grid-cols-1 max-w-md" : "md:grid-cols-2"}`}>
            {/* Monthly Plan */}
            <Card className={`relative border-2 hover:border-primary/50 transition-all hover:shadow-xl hover:-translate-y-1 ${isYearly ? "hidden" : ""}`}>
              <CardHeader className="text-center pb-4">
                <CardTitle className="text-2xl font-bold">Monthly Plan</CardTitle>
                <CardDescription className="text-base mt-2">
                  Perfect for trying out KhaanaAI
                </CardDescription>
                <div className="mt-6">
                  <div className="flex items-baseline justify-center gap-2">
                    <span className="text-5xl font-bold text-foreground">${monthlyPrice}</span>
                    <span className="text-xl text-muted-foreground">/month</span>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-3">
                  {features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter className="flex flex-col gap-3">
                <Button
                  onClick={onEarlyAccessClick}
                  className="w-full button-enticing text-white font-bold py-6 text-lg"
                  size="lg"
                >
                  <Zap className="w-5 h-5 mr-2" />
                  Get Started
                </Button>
                <p className="text-xs text-center text-muted-foreground">
                  Cancel anytime • No credit card required for beta
                </p>
              </CardFooter>
            </Card>

            {/* Yearly Plan */}
            <Card className="relative border-2 border-secondary/50 bg-gradient-to-br from-secondary/5 to-white hover:border-secondary transition-all hover:shadow-xl hover:-translate-y-1">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                <div className="px-4 py-1 rounded-full bg-secondary text-white text-sm font-bold shadow-lg">
                  BEST VALUE
                </div>
              </div>
              <CardHeader className="text-center pb-4 pt-6">
                <CardTitle className="text-2xl font-bold">Yearly Plan</CardTitle>
                <CardDescription className="text-base mt-2">
                  Best value for long-term users
                </CardDescription>
                <div className="mt-6">
                  <div className="flex items-baseline justify-center gap-2">
                    <span className="text-5xl font-bold text-foreground">${yearlyPrice}</span>
                    <span className="text-xl text-muted-foreground">/year</span>
                  </div>
                  <div className="mt-2">
                    <span className="text-lg text-muted-foreground line-through">${monthlyPrice * 12}</span>
                    <span className="text-lg font-semibold text-secondary ml-2">
                      Save ${savings} per year
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-2">
                    Just <span className="font-bold text-foreground">${monthlyEquivalent}</span> per month
                  </p>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-3">
                  {features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter className="flex flex-col gap-3">
                <Button
                  onClick={onEarlyAccessClick}
                  className="w-full bg-secondary hover:bg-secondary/90 text-white font-bold py-6 text-lg shadow-lg"
                  size="lg"
                >
                  <Rocket className="w-5 h-5 mr-2" />
                  Get Started - Save ${savings}
                </Button>
                <p className="text-xs text-center text-muted-foreground">
                  Cancel anytime • No credit card required for beta
                </p>
              </CardFooter>
            </Card>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-12 text-center">
          <p className="text-sm text-muted-foreground mb-4">
            All plans include the same features. Choose what works best for you.
          </p>
          <div className="flex flex-wrap justify-center gap-6 text-sm">
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5 text-secondary" />
              <span className="text-muted-foreground">14-day money-back guarantee</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5 text-secondary" />
              <span className="text-muted-foreground">Cancel anytime</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5 text-secondary" />
              <span className="text-muted-foreground">Free beta access for early signups</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;

