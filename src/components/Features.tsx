import { Calendar, ShoppingCart, Mic, Camera, MessageSquare, ArrowRight, Zap, Star, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";
import dishImg from "@/assets/dish.jpg";
import biryaniImg from "@/assets/biryani.jpg";
import rigatoniImg from "@/assets/italian pasta.jpeg";

interface FeaturesProps {
  onEarlyAccessClick: () => void;
}

const Features = ({ onEarlyAccessClick }: FeaturesProps) => {
  return (
    <section className="py-16 sm:py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 space-y-24 sm:space-y-32">
        {/* Feature 1: AI Recipe Generator */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div className="space-y-6 animate-fade-in-up">
            <div className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center">
              <MessageSquare className="w-7 h-7 text-accent" />
            </div>
            <h3 className="text-3xl sm:text-4xl font-bold text-foreground">
              Create Recipes from Anything
            </h3>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Generate personalized recipes using text, images, or voice. Snap a photo of your fridge, describe what you're craving, or simply speak your ingredients. KhaanaAI's AI instantly creates custom recipes tailored to you. It's cooking made intuitive.
            </p>
          </div>

          <div className="relative animate-slide-in-right">
            <div className="relative w-full max-w-sm mx-auto lg:mx-0 lg:ml-auto image-container-3d animate-swing-forward">
              <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-[3rem] shadow-2xl p-3 image-border-glow">
                <div className="bg-white rounded-[2.5rem] overflow-hidden">
                  <div className="p-6 space-y-4">
                    <h4 className="text-lg font-bold">AI Recipe Generator</h4>
                    
                    {/* Input Methods - Icons Only */}
                    <div className="grid grid-cols-3 gap-3 mb-4">
                      <div className="flex flex-col items-center">
                        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center shadow-lg">
                          <Camera className="w-8 h-8 text-white" />
                        </div>
                      </div>
                      <div className="flex flex-col items-center">
                        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-accent to-accent/80 flex items-center justify-center shadow-lg">
                          <Mic className="w-8 h-8 text-white" />
                        </div>
                      </div>
                      <div className="flex flex-col items-center">
                        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-secondary to-secondary/80 flex items-center justify-center shadow-lg">
                          <MessageSquare className="w-8 h-8 text-white" />
                        </div>
                      </div>
                    </div>

                    {/* Example Input */}
                    <div className="bg-gray-50 rounded-xl p-3 mb-4">
                      <p className="text-xs text-muted-foreground mb-2">You asked:</p>
                      <p className="text-sm">"Show me a delicious pasta recipe"</p>
                    </div>

                    {/* Generated Recipe */}
                    <div className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-2xl overflow-hidden image-glow-effect">
                      <img src={rigatoniImg} alt="Spicy Rigatoni with Tomato Sauce" className="w-full h-40 object-cover image-pop-effect" />

                      {/* Recipe Details */}
                      <div className="p-4 space-y-3">
                        <h5 className="font-bold text-sm">Spicy Rigatoni with Tomato Sauce</h5>
                        
                        {/* Stats */}
                        <div className="flex items-center space-x-3 text-xs">
                          <span className="px-2 py-1 rounded-full bg-primary/10 text-primary font-medium">25 min</span>
                          <span className="px-2 py-1 rounded-full bg-accent/10 text-accent font-medium">Easy</span>
                          <span className="px-2 py-1 rounded-full bg-secondary/10 text-secondary font-medium">520 kcal</span>
                        </div>

                        {/* Tags */}
                        <div className="flex flex-wrap gap-1.5">
                          <span className="text-xs px-2 py-0.5 rounded-full bg-green-100 text-green-700">Vegetarian</span>
                          <span className="text-xs px-2 py-0.5 rounded-full bg-orange-100 text-orange-700">Italian</span>
                          <span className="text-xs px-2 py-0.5 rounded-full bg-red-100 text-red-700">Spicy</span>
                        </div>

                        {/* Ingredients Preview */}
                        <div className="pt-2 border-t border-gray-200">
                          <p className="text-xs text-muted-foreground mb-1">Ingredients:</p>
                          <p className="text-xs">Rigatoni pasta, Tomato sauce, Garlic, Parmesan...</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Feature 2: Meal Prep */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div className="relative order-1 lg:order-1 animate-slide-in-right">
            <div className="relative w-full max-w-sm mx-auto lg:mx-0 lg:mr-auto image-container-3d animate-swing-forward">
              <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-[3rem] shadow-2xl p-3 image-border-glow">
                <div className="bg-white rounded-[2.5rem] overflow-hidden">
                  <div className="p-6 space-y-4">
                    <h4 className="text-lg font-bold">Today's Meals</h4>

                    {/* Breakfast Card with Detailed Macros */}
                    <div className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-2xl p-4 space-y-3">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-semibold">Breakfast</span>
                        <span className="text-xs px-2 py-1 rounded-full bg-secondary text-white">8:00 AM</span>
                      </div>
                      
                      <p className="text-sm text-muted-foreground mb-3">Avocado Toast with Scrambled Eggs</p>

                      {/* Total Macros */}
                      <div className="bg-white rounded-xl p-3 mb-3">
                        <p className="text-xs text-muted-foreground mb-2">Total Macros</p>
                        <div className="text-2xl font-bold text-primary mb-1">420 cal</div>
                      </div>

                      {/* Detailed Macro Breakdown */}
                      <div className="space-y-3">
                        <div>
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-sm font-medium">Protein</span>
                            <span className="text-sm font-bold text-primary">18g</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div className="bg-primary rounded-full h-2" style={{ width: "36%" }}></div>
                          </div>
                        </div>

                        <div>
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-sm font-medium">Fats</span>
                            <span className="text-sm font-bold text-accent">24g</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div className="bg-accent rounded-full h-2" style={{ width: "48%" }}></div>
                          </div>
                        </div>

                        <div>
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-sm font-medium">Carbs</span>
                            <span className="text-sm font-bold text-secondary">32g</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div className="bg-secondary rounded-full h-2" style={{ width: "64%" }}></div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Daily Progress */}
                    <div className="bg-gray-50 rounded-xl p-3">
                      <p className="text-xs text-muted-foreground mb-2">Daily Progress</p>
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-semibold">420 / 2,000 cal</span>
                        <span className="text-xs text-secondary font-medium">21%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6 order-2 lg:order-2 animate-fade-in-up">
            <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center">
              <Calendar className="w-7 h-7 text-primary" />
            </div>
            <h3 className="text-3xl sm:text-4xl font-bold text-foreground">
              Plan Your Week Effortlessly
            </h3>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary/20 backdrop-blur-sm border border-secondary/30">
              <Rocket className="w-4 h-4 text-secondary" />
              <span className="text-sm font-medium text-secondary">Feature Launching Soon</span>
            </div>
            <p className="text-lg text-muted-foreground leading-relaxed">
              KhaanaAI creates your entire week's meal plan with detailed nutrition insights. Track your macros, protein, fats, and carbs for each meal. Get granular data that helps you stay on track with your health goals—all in one intelligent system.
            </p>
          </div>
        </div>

        {/* Feature 3: Smart Grocery */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div className="space-y-6 order-1 lg:order-1 animate-fade-in-up">
            <div className="w-14 h-14 rounded-2xl bg-secondary/10 flex items-center justify-center">
              <ShoppingCart className="w-7 h-7 text-secondary" />
            </div>
            <h3 className="text-3xl sm:text-4xl font-bold text-foreground">
              Shop Smarter, Eat Healthier
            </h3>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary/20 backdrop-blur-sm border border-secondary/30">
              <Rocket className="w-4 h-4 text-secondary" />
              <span className="text-sm font-medium text-secondary">Feature Launching Soon</span>
            </div>
            <p className="text-lg text-muted-foreground leading-relaxed">
              <strong className="text-foreground">Get more bang for your buck</strong>—save money on groceries, create more meals from the same ingredients, and never compromise on taste. Stop spending on takeout. Cook healthier, personalized meals to your heart's content while keeping more money in your pocket.
            </p>
          </div>

          <div className="relative order-2 lg:order-2 animate-slide-in-right">
            <div className="relative w-full max-w-sm mx-auto lg:mx-0 lg:ml-auto image-container-3d animate-swing-forward">
              <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-[3rem] shadow-2xl p-3 image-border-glow">
                <div className="bg-white rounded-[2.5rem] overflow-hidden">
                  <div className="p-6 space-y-4">
                    <h4 className="text-lg font-bold">Smart Shopping List</h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-3 bg-red-50 border border-red-200 rounded-lg">
                        <span className="text-sm line-through">Sugary Cereal</span>
                        <span className="text-xs text-red-600 font-semibold">High Sugar</span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-secondary/10 border border-secondary/30 rounded-lg">
                        <span className="text-sm">Oatmeal</span>
                        <span className="text-xs text-secondary font-semibold">Better Choice</span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <span className="text-sm">Fresh Vegetables</span>
                        <span className="text-xs text-primary font-semibold">$12.50</span>
                      </div>
                      <div className="mt-4 p-4 bg-gradient-to-r from-secondary/10 to-accent/10 rounded-xl">
                        <div className="flex justify-between items-center">
                          <span className="font-semibold">Total Savings:</span>
                          <span className="text-2xl font-bold text-secondary">$24.80</span>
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

export default Features;
