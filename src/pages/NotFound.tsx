
import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Home, ArrowLeft, Search } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 p-4">
      <div className="text-center max-w-2xl mx-auto animate-fade-in">
        {/* 404 Animation */}
        <div className="mb-8">
          <div className="text-8xl md:text-9xl font-bold text-orange-500 mb-4 animate-pulse">
            404
          </div>
          <div className="w-32 h-1 bg-orange-500 mx-auto mb-6 animate-scale-in"></div>
        </div>

        {/* Error Message */}
        <div className="mb-8 animate-slide-in-up">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Oops! Page Not Found
          </h1>
          <p className="text-xl text-gray-600 mb-2">
            The page you're looking for doesn't exist or has been moved.
          </p>
          <p className="text-gray-500">
            Attempted to access: <code className="bg-gray-200 px-2 py-1 rounded text-sm">{location.pathname}</code>
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8 animate-slide-in-up">
          <Link to="/">
            <Button 
              className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-3 text-lg font-semibold transition-all duration-300 hover:scale-105 flex items-center gap-2"
            >
              <Home className="w-5 h-5" />
              Go Home
            </Button>
          </Link>
          
          <Button 
            variant="outline"
            onClick={() => window.history.back()}
            className="border-orange-600 text-orange-600 hover:bg-orange-50 px-6 py-3 text-lg font-semibold transition-all duration-300 hover:scale-105 flex items-center gap-2"
          >
            <ArrowLeft className="w-5 h-5" />
            Go Back
          </Button>
        </div>

        {/* Popular Links */}
        <div className="bg-white rounded-lg p-6 shadow-lg animate-slide-in-up">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center justify-center gap-2">
            <Search className="w-5 h-5 text-orange-600" />
            Maybe you were looking for:
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <Link 
              to="/membership" 
              className="text-orange-600 hover:text-orange-700 hover:underline transition-colors duration-300 font-medium"
            >
              Membership Plans
            </Link>
            <Link 
              to="/classes" 
              className="text-orange-600 hover:text-orange-700 hover:underline transition-colors duration-300 font-medium"
            >
              Fitness Classes
            </Link>
            <Link 
              to="/trainers" 
              className="text-orange-600 hover:text-orange-700 hover:underline transition-colors duration-300 font-medium"
            >
              Our Trainers
            </Link>
            <Link 
              to="/contact" 
              className="text-orange-600 hover:text-orange-700 hover:underline transition-colors duration-300 font-medium"
            >
              Contact Us
            </Link>
          </div>
        </div>

        {/* Fun Element */}
        <div className="mt-8 text-gray-400 animate-fade-in">
          <p className="text-sm">
            🏋️‍♂️ Don't worry, even the best athletes miss sometimes!
          </p>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
