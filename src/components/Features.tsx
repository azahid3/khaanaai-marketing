import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import AutoScroll from "embla-carousel-auto-scroll";

// import local images from /src/assets
import biryaniImg from "@/assets/biryani.jpg";
import haleemImg from "@/assets/haleem.jpg";
import naanImg from "@/assets/naan.jpg";
import dishImg from "@/assets/dish.jpg";

const foods = [
  {
    name: "Chicken Biryani",
    image: biryaniImg,
    emoji: "🍛",
  },
  {
    name: "Haleem",
    image: haleemImg,
    emoji: "🥘",
  },
  {
    name: "Naan",
    image: naanImg,
    emoji: "🫓",
  },
  {
    name: "Butter Chicken",
    image: dishImg,
    emoji: "🍲",
  },
];

const Features = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16 animate-fade-in">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground">
            Why Gen Z Loves KhaanaAI
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need to cook amazing desi food without the stress,
            confusion, or empty wallet.
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            plugins={[
              AutoScroll({
                speed: 1,
                stopOnInteraction: false,
              }),
            ]}
            className="w-full"
          >
            <CarouselContent className="gap-x-6">
              {foods.map((food, index) => (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-2">
                    <div className="relative group overflow-hidden rounded-3xl shadow-card hover:shadow-glow transition-all duration-300 hover:-translate-y-2">
                      <img
                        src={food.image}
                        alt={`Delicious ${food.name}`}
                        className="w-full h-80 object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-dark/40 to-transparent"></div>
                      <div className="absolute bottom-0 left-0 right-0 p-6">
                        <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                          {food.emoji} {food.name}
                        </h3>
                      </div>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </div>
      </div>
    </section>
  );
};

export default Features;
