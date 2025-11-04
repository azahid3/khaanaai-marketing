import { ChefHat } from "lucide-react";

interface NavigationProps {
  onEarlyAccessClick: () => void;
}

const Navigation = ({ onEarlyAccessClick }: NavigationProps) => {
  return (
    <nav className="relative z-50 gradient-hero backdrop-blur-md">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center h-16 sm:h-20">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center shadow-lg">
              <ChefHat className="w-5 h-5 sm:w-6 sm:h-6 text-white drop-shadow-lg" />
            </div>
            <span className="text-lg sm:text-xl font-bold text-white drop-shadow-lg">
              KhaanaAI
            </span>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
