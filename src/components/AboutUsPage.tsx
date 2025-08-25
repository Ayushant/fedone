import React from "react";
import { useNavigate } from "react-router-dom";
import { Users, Target, Award, BookOpen, Linkedin } from "lucide-react";

export const AboutUsPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white">
      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #f1f1f1;
          border-radius: 3px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #c1c1c1;
          border-radius: 3px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #a8a8a8;
        }
      `}</style>
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4">
          <div className="flex items-center justify-center">
            <h1 className="text-xl sm:text-2xl font-bold text-gray-900">About Us</h1>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Hero Section */}
        <section className="text-center mb-12 sm:mb-16">
          {/* <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Transforming Business Education
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Our simulation platform is a cutting-edge educational tool designed to bridge 
            the gap between theoretical knowledge and practical business management experience.
          </p> */}
        </section>

        {/* About Xaction Section */}
        <section className="mb-12 sm:mb-16">
          <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-2xl shadow-xl p-6 sm:p-8 md:p-12 border-l-4 border-orange-500">
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-orange-800 mb-6 sm:mb-8 text-center">
              About Xaction
            </h3>
            <div className="prose prose-lg max-w-none text-gray-800 leading-relaxed space-y-4 sm:space-y-6">
              <p className="text-sm sm:text-base md:text-lg font-medium bg-white/50 p-4 sm:p-6 rounded-xl shadow-sm">
                Xaction is a business vertical of Ground Up Consulting which focuses on building 
                simulations as close to real life as possible for management students. Xaction 
                simulations are not operating at 30,000 ft from the ground level but mimic the 
                real world challenges that any management graduate is likely to face in their 
                first 5 years of their career.
              </p>
              <p className="text-sm sm:text-base md:text-lg font-medium bg-white/50 p-4 sm:p-6 rounded-xl shadow-sm">
                The simulations will test your decision making capability in face of the challenges 
                and the constraints. This becomes critical because decisions in real life are always 
                taken with constraints because the resources are minimal.
              </p>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="grid md:grid-cols-2 gap-12 mb-16">
          {/* <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-2xl p-8">
            <div className="bg-orange-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
              <Target className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
            <p className="text-gray-700 leading-relaxed">
              To empower the next generation of business leaders by providing immersive, 
              realistic simulations that develop critical thinking, decision-making, and 
              leadership skills essential for success in today's dynamic business environment.
            </p>
          </div> */}

          {/* <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8">
            <div className="bg-blue-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
              <BookOpen className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
            <p className="text-gray-700 leading-relaxed">
              To become the leading platform for business simulation education globally, 
              revolutionizing how students learn management principles through technology-driven, 
              experiential learning methodologies.
            </p>
          </div> */}
        </section>

        {/* Key Features */}
        <section className="mb-12 sm:mb-16">
          <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 text-center mb-8 sm:mb-12 px-2">
            What Makes Us Different
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
            <div className="text-center p-4 sm:p-6">
              <div className="bg-green-100 w-16 h-16 sm:w-20 sm:h-20 rounded-2xl flex items-center justify-center mx-auto mb-4 sm:mb-6">
                <Users className="w-8 h-8 sm:w-10 sm:h-10 text-green-600" />
              </div>
              <h4 className="text-lg sm:text-xl font-semibold text-gray-900 mb-3 sm:mb-4">
                Collaborative Learning
              </h4>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                Work in teams, make collective decisions, and learn from diverse perspectives 
                in a collaborative environment that mirrors real-world business dynamics.
              </p>
            </div>

            <div className="text-center p-4 sm:p-6">
              <div className="bg-purple-100 w-16 h-16 sm:w-20 sm:h-20 rounded-2xl flex items-center justify-center mx-auto mb-4 sm:mb-6">
                <Target className="w-8 h-8 sm:w-10 sm:h-10 text-purple-600" />
              </div>
              <h4 className="text-lg sm:text-xl font-semibold text-gray-900 mb-3 sm:mb-4">
                Real-World Scenarios
              </h4>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                Experience authentic business challenges based on actual industry case studies 
                and current market conditions that professionals face daily.
              </p>
            </div>

            <div className="text-center p-4 sm:p-6 sm:col-span-2 md:col-span-1">
              <div className="bg-yellow-100 w-16 h-16 sm:w-20 sm:h-20 rounded-2xl flex items-center justify-center mx-auto mb-4 sm:mb-6">
                <Award className="w-8 h-8 sm:w-10 sm:h-10 text-yellow-600" />
              </div>
              <h4 className="text-lg sm:text-xl font-semibold text-gray-900 mb-3 sm:mb-4">
                Performance Analytics
              </h4>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                Track your progress, analyze decision outcomes, and receive detailed feedback 
                to continuously improve your management and leadership capabilities.
              </p>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="bg-gray-50 rounded-2xl p-6 sm:p-8 md:p-12 mb-12 sm:mb-16">
          <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 text-center mb-8 sm:mb-12 px-2">
            Our Team
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            <div className="bg-white rounded-xl p-4 sm:p-6 text-center shadow-sm">
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full mx-auto mb-4 sm:mb-6 overflow-hidden border-4 border-orange-100 shadow-lg">
                <img 
                  src="/p1.jpg" 
                  alt="Priyaranjan Kumar"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <h4 className="text-lg sm:text-xl font-semibold text-gray-900 mb-3 sm:mb-4">
                Priyaranjan Kumar
              </h4>
              <div className="text-gray-600 text-xs sm:text-sm leading-relaxed space-y-2 sm:space-y-3 text-left h-40 sm:h-48 overflow-y-auto pr-2 custom-scrollbar">
                <p>
                  Priyaranjan Kumar is an Engineer and Management Post Graduate by Education but a Salesman by choice. He has spent 20 years in the corporate world in leadership & CXO positions with Aditya Birla Fashion & Retail (Pantaloons), Mars Wrigley India, Nivea India, Snapdeal, Iconic Fashion and Guardian Pharmacy.
                </p>
                <p>
                  He is the founder of Ground up Consulting which specialises in GTM execution, Retail Store Location Analytics and Business Transformation for D2C brands in Offline distribution and Fashion & Wellness Retail.
                </p>
                <p>
                  He is a visiting faculty at IIM Kashipur, IIM Vizag, BIM Trichy, XIM Bhubaneswar, IRMA and IMI Delhi where teaches courses on Sales & Distribution and Retail Management. He is also pursuing Executive PHD in Strategy from SP Jain Institute of Management & Research Mumbai.
                </p>
                <p>
                  He has recently turned an Author with his best seller "Tales of Sales" written specifically for graduating students and early stage professionals as a Fun, Factual and Fundamental guide for navigating their careers.
                </p>
              </div>
              <div className="mt-3 sm:mt-4 pt-3 border-t border-gray-200">
                <a 
                  href="https://www.linkedin.com/in/priyaranjan-kumar-09927220/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-800 underline text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors"
                >
                  <Linkedin className="w-3 h-3 sm:w-4 sm:h-4" />
                  LinkedIn Profile
                </a>
              </div>
            </div>

            <div className="bg-white rounded-xl p-4 sm:p-6 text-center shadow-sm">
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full mx-auto mb-4 sm:mb-6 overflow-hidden border-4 border-blue-100 shadow-lg">
                <img 
                  src="/p2.jpg" 
                  alt="Akshansh Vidyarthy"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <h4 className="text-lg sm:text-xl font-semibold text-gray-900 mb-3 sm:mb-4">
                Akshansh Vidyarthy
              </h4>
              <div className="text-gray-600 text-xs sm:text-sm leading-relaxed space-y-2 sm:space-y-3 text-left h-40 sm:h-48 overflow-y-auto pr-2 custom-scrollbar">
                <p>
                  Akshansh is a marketing enthusiast with an MBA in Marketing, bringing strong experience in sales, retail management, and brand development. He specializes in consumer insights, market research, and go-to-market execution, with a sharp focus on building strategies that resonate with evolving customer needs.
                </p>
                <p>
                  His background includes channel development projects and entrepreneurial ventures, where he learned to align strategic vision with on-ground realities. With a passion for brand storytelling and sustainable growth, he thrives at bridging strategy with execution, ensuring ideas are not only conceptualized but also effectively implemented.
                </p>
                <p>
                  Driven to create impactful learning and growth experiences, he leverages business simulations and real-world problem-solving to deliver results that inspire both teams and organizations.
                </p>
              </div>
              <div className="mt-3 sm:mt-4 pt-3 border-t border-gray-200">
                <a 
                  href="https://www.linkedin.com/in/akshansh-vidyarthy-845a2412a/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-800 underline text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors"
                >
                  <Linkedin className="w-3 h-3 sm:w-4 sm:h-4" />
                  LinkedIn Profile
                </a>
              </div>
            </div>

            <div className="bg-white rounded-xl p-4 sm:p-6 text-center shadow-sm md:col-span-2 lg:col-span-1">
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full mx-auto mb-4 sm:mb-6 overflow-hidden border-4 border-green-100 shadow-lg">
                <img 
                  src="/p3.PNG" 
                  alt="Ayushant Khandekar"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <h4 className="text-lg sm:text-xl font-semibold text-gray-900 mb-3 sm:mb-4">
                Ayushant Khandekar
              </h4>
              <div className="text-gray-600 text-xs sm:text-sm leading-relaxed space-y-2 sm:space-y-3 text-left h-40 sm:h-48 overflow-y-auto pr-2 custom-scrollbar">
                <p>
                  Ayushant is an expert in tech development and AI-driven solutions, Founder of Atkind, a Founder Member at TrayaTech Labs, and building FairPlace.in, an AI-driven e-commerce solution for retailers in a Bengaluru-based startup.
                </p>
                <p>
                  He also serves as a Technical Advisor to a Turkey-based venture and has led teams at Fema Technology (Finite Element Modeling and Analysis) to develop advanced building analysis and structural design software for the Indian ecosystem.
                </p>
                <p>
                  His expertise spans full-stack development, UI/UX design, automation, and AI integration, enabling the creation of scalable digital products that combine creativity with engineering depth.
                </p>
                <p>
                  With experience across founder, advisor, and leadership roles, he is passionate about harnessing emerging technologies to transform bold ideas into future-ready realities.
                </p>
              </div>
              <div className="mt-3 sm:mt-4 pt-3 border-t border-gray-200">
                <a 
                  href="https://www.linkedin.com/in/ayushant" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-800 underline text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors"
                >
                  <Linkedin className="w-3 h-3 sm:w-4 sm:h-4" />
                  LinkedIn Profile
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="text-center">
          <div className="bg-gradient-to-r from-orange-600 to-orange-700 rounded-2xl p-6 sm:p-8 md:p-12 text-white">
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold mb-4 sm:mb-6 px-2">
              Ready to Transform Your Learning Experience?
            </h3>
            <p className="text-base sm:text-lg md:text-xl mb-6 sm:mb-8 text-orange-100 px-2">
              Join thousands of students who have enhanced their business acumen 
              through our innovative simulation platform.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-2">
              <button
                onClick={() => navigate("/login")}
                className="bg-white text-orange-600 px-6 sm:px-8 py-2.5 sm:py-3 rounded-lg font-semibold hover:bg-orange-50 transition-colors text-sm sm:text-base"
              >
                Start Simulation
              </button>
              <button
                onClick={() => navigate("/")}
                className="border-2 border-white text-white px-6 sm:px-8 py-2.5 sm:py-3 rounded-lg font-semibold hover:bg-white hover:text-orange-600 transition-colors text-sm sm:text-base"
              >
                Learn More
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};
