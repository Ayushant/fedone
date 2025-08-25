import React from "react";
import { useLocation } from "react-router-dom";

export const GlobalFooter: React.FC = () => {
  const location = useLocation();

  // Don't show footer on dashboard pages
  const dashboardPaths = ['/student', '/admin', '/super-admin', '/simulation'];
  const isDashboardPage = dashboardPaths.some(path => location.pathname.startsWith(path));
  
  if (isDashboardPage) {
    return null;
  }

  return (
    <footer className="bg-gray-800 text-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-gray-400">
            © 2025 atkind All rights reserved.
          </p>
          <p className="text-gray-400 mt-2">
            Powered by{" "}
            <a 
              href="https://www.atkind.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-orange-400 hover:text-orange-300 underline transition-colors duration-200"
            >
              atkind.com
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};
