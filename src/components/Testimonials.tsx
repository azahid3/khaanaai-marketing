import { Card } from "@/components/ui/card";
import { Star } from "lucide-react";

const testimonials = [
  {
    quote: "Khaana AI saved my dinner when I had only onions & dal left! Made the most fire dal tadka ever. 🔥",
    author: "Priya K.",
    role: "College Student",
    rating: 5,
  },
  {
    quote: "Finally, an AI that knows chai isn't just tea. The recipes actually taste like home cooking.",
    author: "Arjun M.",
    role: "Software Engineer",
    rating: 5,
  },
  {
    quote: "Stopped ordering Uber Eats every night. Saved like $200 this month already. Plus my biryani slaps now.",
    author: "Zara S.",
    role: "Design Student",
    rating: 5,
  },
];

const Testimonials = () => {
  return (
    <section className="py-24 bg-accent/20 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_50%,hsl(var(--accent)/0.1),transparent_50%)]"></div>
        <div className="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(circle_at_70%_50%,hsl(var(--primary)/0.1),transparent_50%)]"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center space-y-4 mb-16 animate-fade-in">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground">
            What Gen Z is Saying
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Real reviews from real students who stopped wasting money on takeout
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="p-6 bg-card border-2 border-primary/10 hover:border-primary/30 transition-all hover-lift"
            >
              <div className="space-y-4">
                {/* Stars */}
                <div className="flex gap-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-card-foreground leading-relaxed">
                  "{testimonial.quote}"
                </p>

                {/* Author */}
                <div className="pt-4 border-t border-border">
                  <p className="font-semibold text-card-foreground">
                    {testimonial.author}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
