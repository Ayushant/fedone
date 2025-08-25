import React from "react";
import { Play, Users, Info } from "lucide-react";

export const LandingPage: React.FC = () => {
  return (
    <div>
      {/* Main Content */}
      <main>
        {/* Hero Section - Demo Video */}
        <section className="bg-gradient-to-r from-pink-500 via-purple-500 to-pink-600 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 md:py-24">
            <div className="text-center">
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-6xl font-bold mb-6 sm:mb-8 px-2">
                Demo Video and Brief about the simulation
              </h1>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 sm:p-6 md:p-8 max-w-4xl mx-auto">
                <div className="aspect-video bg-white/20 rounded-xl flex items-center justify-center mb-4 sm:mb-6">
                  <Play className="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 text-white/80" />
                </div>
                <p className="text-sm sm:text-base md:text-lg text-white/90 leading-relaxed px-2">
                  Experience the Area Manager Simulation - an immersive 
                  educational platform designed to help students understand real-world 
                  business management scenarios. Navigate through complex decision-making 
                  processes and learn essential management skills in a risk-free environment.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Upcoming Simulations Section */}
        <section className="bg-gray-50 py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-8 sm:mb-12 px-2">
                Our coming up simulation and other activities
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
                <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6 hover:shadow-xl transition-shadow">
                  <div className="bg-orange-100 w-12 h-12 sm:w-16 sm:h-16 rounded-xl flex items-center justify-center mx-auto mb-3 sm:mb-4">
                    <Users className="w-6 h-6 sm:w-8 sm:h-8 text-orange-600" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2 sm:mb-3">
                    Team Management Simulation
                  </h3>
                  <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                    Learn to manage diverse teams, allocate resources, and drive productivity 
                    in various business scenarios.
                  </p>
                </div>

                <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6 hover:shadow-xl transition-shadow">
                  <div className="bg-blue-100 w-12 h-12 sm:w-16 sm:h-16 rounded-xl flex items-center justify-center mx-auto mb-3 sm:mb-4">
                    <Play className="w-6 h-6 sm:w-8 sm:h-8 text-blue-600" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2 sm:mb-3">
                    Strategic Planning Workshop
                  </h3>
                  <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                    Develop long-term strategic thinking skills through interactive 
                    planning exercises and real-world case studies.
                  </p>
                </div>

                <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6 hover:shadow-xl transition-shadow sm:col-span-2 md:col-span-1">
                  <div className="bg-green-100 w-12 h-12 sm:w-16 sm:h-16 rounded-xl flex items-center justify-center mx-auto mb-3 sm:mb-4">
                    <Info className="w-6 h-6 sm:w-8 sm:h-8 text-green-600" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2 sm:mb-3">
                    Crisis Management Training
                  </h3>
                  <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                    Master the art of making critical decisions under pressure 
                    and leading teams through challenging situations.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

      </main>
    </div>
  );
};
