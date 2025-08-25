import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Play, Users, Mail, Info } from "lucide-react";

export const GlobalHeader: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleNavigation = (section: string) => {
    switch (section) {
      case "home":
        navigate("/");
        window.scrollTo({ top: 0, behavior: "smooth" });
        break;
      case "about":
        navigate("/about");
        break;
      case "simulation":
        navigate("/login");
        break;
      case "contact":
        navigate("/contact");
        break;
      default:
        break;
    }
  };

  // Don't show header on dashboard pages
  const dashboardPaths = ['/student', '/admin', '/super-admin', '/simulation'];
  const isDashboardPage = dashboardPaths.some(path => location.pathname.startsWith(path));
  
  if (isDashboardPage) {
    return null;
  }

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-16">
          {/* Logo/Brand */}
          <div className="flex items-center">
            <button 
              onClick={() => navigate("/")}
              className="text-lg sm:text-xl font-semibold text-gray-900 hover:text-orange-600 transition-colors"
            >
              xaction.in
            </button>
          </div>

          {/* Navigation Buttons */}
          <nav className="flex space-x-1 sm:space-x-2 md:space-x-4">
            <button
              onClick={() => handleNavigation("home")}
              className="px-2 sm:px-4 md:px-6 py-1.5 sm:py-2 bg-orange-500 text-white rounded-md hover:bg-orange-600 transition-colors duration-200 flex items-center gap-1 sm:gap-2 text-xs sm:text-sm md:text-base"
            >
              <Users className="w-3 h-3 sm:w-4 sm:h-4" />
              <span className="hidden sm:inline">Home</span>
            </button>
            <button
              onClick={() => handleNavigation("about")}
              className="px-2 sm:px-4 md:px-6 py-1.5 sm:py-2 bg-orange-500 text-white rounded-md hover:bg-orange-600 transition-colors duration-200 flex items-center gap-1 sm:gap-2 text-xs sm:text-sm md:text-base"
            >
              <Info className="w-3 h-3 sm:w-4 sm:h-4" />
              <span className="hidden sm:inline">About</span>
            </button>
            <button
              onClick={() => handleNavigation("simulation")}
              className="px-2 sm:px-4 md:px-6 py-1.5 sm:py-2 bg-orange-500 text-white rounded-md hover:bg-orange-600 transition-colors duration-200 flex items-center gap-1 sm:gap-2 text-xs sm:text-sm md:text-base"
            >
              <Play className="w-3 h-3 sm:w-4 sm:h-4" />
              <span className="hidden sm:inline">Simulation</span>
            </button>
            <button
              onClick={() => handleNavigation("contact")}
              className="px-2 sm:px-4 md:px-6 py-1.5 sm:py-2 bg-orange-500 text-white rounded-md hover:bg-orange-600 transition-colors duration-200 flex items-center gap-1 sm:gap-2 text-xs sm:text-sm md:text-base"
            >
              <Mail className="w-3 h-3 sm:w-4 sm:h-4" />
              <span className="hidden sm:inline">Contact</span>
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
};
