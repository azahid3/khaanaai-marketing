import { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, ChefHat } from "lucide-react";

const testimonials = [
  { name: "Priya K.", quote: "KhaanaAI understands my pantry better than I do!", avatar: "PK", emoji: "👩🏽" },
  { name: "Marcus T.", quote: "Finally, an app that gets my cooking style.", avatar: "MT", emoji: "👨🏽" },
  { name: "Anjali R.", quote: "My family thinks I've become a chef overnight.", avatar: "AR", emoji: "👩🏽" },
  { name: "David L.", quote: "This is what AI should be used for!", avatar: "DL", emoji: "👨🏼" },
  { name: "Sophia M.", quote: "Meal planning has never been this easy.", avatar: "SM", emoji: "👩🏼" },
  { name: "James P.", quote: "I'm trying cuisines I never thought I could make.", avatar: "JP", emoji: "👨🏼" },
  { name: "Nina S.", quote: "Perfect for busy professionals who love home cooking.", avatar: "NS", emoji: "👩🏼" },
  { name: "Ahmed K.", quote: "It's transformed my relationship with food.", avatar: "AK", emoji: "👨🏽" },
  { name: "Rachel W.", quote: "My friends ask me for my secret ingredient—it's KhaanaAI!", avatar: "RW", emoji: "👩🏼" },
  { name: "Chen L.", quote: "I'm wasting less food and eating better.", avatar: "CL", emoji: "👨🏼" },
];

const Testimonials = () => {
  const [isPaused, setIsPaused] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Create duplicate testimonials for seamless loop
  const duplicatedTestimonials = [...testimonials, ...testimonials, ...testimonials];

  useEffect(() => {
    if (!scrollRef.current || isPaused) return;

    const scrollContainer = scrollRef.current;
    const scrollWidth = scrollContainer.scrollWidth / 3; // Divide by 3 since we duplicated 3 times
    
    let scrollPosition = 0;
    
    const scroll = () => {
      if (isPaused) return;
      
      scrollPosition += 0.5; // Adjust speed here (lower = slower)
      
      if (scrollPosition >= scrollWidth) {
        scrollPosition = 0;
      }
      
      scrollContainer.scrollLeft = scrollPosition;
    };

    const interval = setInterval(scroll, 16); // ~60fps smooth scrolling
    
    return () => clearInterval(interval);
  }, [isPaused]);

  // Handle manual navigation
  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -300, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 300, behavior: 'smooth' });
    }
  };

  return (
    <section className="py-16 sm:py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 sm:mb-16 animate-fade-in-up">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
            <ChefHat className="w-8 h-8 text-primary" />
          </div>
          <div className="text-sm font-semibold text-secondary uppercase tracking-wider mb-4">
            TESTIMONIALS
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
            Our Recipes Are Loved By More Than 250,000 Home Cooks
          </h2>
          <p className="text-lg text-muted-foreground">
            Hear directly from our customers.
          </p>
        </div>

        {/* Carousel */}
        <div
          className="relative max-w-6xl mx-auto"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Navigation Buttons */}
          <button
            onClick={scrollLeft}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center hover:scale-110 transition-smooth hover:shadow-xl"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-6 h-6 text-foreground" />
          </button>
          <button
            onClick={scrollRight}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center hover:scale-110 transition-smooth hover:shadow-xl"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-6 h-6 text-foreground" />
          </button>

          {/* Continuously Scrolling Cards - Desktop */}
          <div className="hidden md:flex overflow-hidden">
            <div
              ref={scrollRef}
              className="flex gap-4 overflow-x-auto scrollbar-hide"
              style={{
                scrollbarWidth: 'none',
                msOverflowStyle: 'none',
              }}
            >
              {duplicatedTestimonials.map((testimonial, i) => (
                <div
                  key={`${testimonial.name}-${i}`}
                  className="flex-shrink-0 bg-white rounded-2xl shadow-lg p-6 transition-all duration-300 hover:scale-105"
                  style={{
                    minWidth: "280px",
                    maxWidth: "280px",
                  }}
                >
                  <div className="flex flex-col items-center text-center space-y-4">
                    <div className="w-16 h-16 rounded-full bg-gradient-orange flex items-center justify-center text-3xl">
                      {testimonial.emoji}
                    </div>
                    <p className="text-foreground font-medium leading-relaxed">
                      "{testimonial.quote}"
                    </p>
                    <div className="font-semibold text-sm text-muted-foreground">
                      {testimonial.name}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile - Single Card Display */}
          <div className="md:hidden flex justify-center">
            <div className="bg-white rounded-2xl shadow-lg p-6 max-w-sm w-full animate-fade-in">
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-gradient-orange flex items-center justify-center text-3xl">
                  {testimonials[0].emoji}
                </div>
                <p className="text-foreground font-medium leading-relaxed text-lg">
                  "{testimonials[0].quote}"
                </p>
                <div className="font-semibold text-sm text-muted-foreground">
                  {testimonials[0].name}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
