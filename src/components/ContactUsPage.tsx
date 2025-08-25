import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Mail, Phone, MapPin, Send, Clock } from "lucide-react";

export const ContactUsPage: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setSubmitted(true);
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        {/* <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4"> */}
          {/* <div className="flex items-center justify-center">
            <h1 className="text-xl sm:text-2xl font-bold text-gray-900">Contact Us</h1>
          </div> */}
        {/* </div> */}
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Hero Section */}
        <section className="text-center mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 sm:mb-6 px-2">
            Get in Touch
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed px-2">
            Have questions about our simulation platform? Need support or want to discuss 
            partnerships? We're here to help and would love to hear from you.
          </p>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12">
          {/* Contact Form */}
          <section className="bg-white rounded-2xl shadow-lg p-4 sm:p-6 md:p-8">
            <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-6">Send us a Message</h3>
            
            {submitted && (
              <div className="bg-green-50 border border-green-200 text-green-700 px-3 sm:px-4 py-2 sm:py-3 rounded-lg mb-4 sm:mb-6 text-sm sm:text-base">
                Thank you for your message! We'll get back to you within 24 hours.
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1 sm:mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    placeholder="Your full name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1 sm:mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    placeholder="your.email@example.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1 sm:mb-2">
                  Subject *
                </label>
                <input
                  type="text"
                  name="subject"
                  required
                  value={formData.subject}
                  onChange={handleInputChange}
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="What's this about?"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1 sm:mb-2">
                  Message *
                </label>
                <textarea
                  name="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={handleInputChange}
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent resize-none"
                  placeholder="Tell us how we can help you..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-orange-600 text-white py-2.5 sm:py-3 px-4 sm:px-6 rounded-lg font-semibold hover:bg-orange-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2 text-sm sm:text-base"
              >
                {isSubmitting ? (
                  <div className="w-4 h-4 sm:w-5 sm:h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <Send className="w-4 h-4 sm:w-5 sm:h-5" />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </section>

          {/* Contact Information */}
          {/* <section className="space-y-6 sm:space-y-8"> */}
            {/* Contact Details */}
            {/* <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-2xl p-4 sm:p-6 md:p-8"> */}
              {/* <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-6">Contact Information</h3> */}
              {/* <div className="space-y-4 sm:space-y-6"> */}
                {/* <div className="flex items-start gap-3 sm:gap-4"> */}
                  {/* <div className="bg-orange-600 p-2 sm:p-3 rounded-lg flex-shrink-0"> */}
                    {/* <Mail className="w-4 h-4 sm:w-6 sm:h-6 text-white" /> */}
                  {/* </div> */}
                  {/* <div className="min-w-0 flex-1"> */}
                    {/* <h4 className="font-semibold text-gray-900 mb-1 text-sm sm:text-base">Email</h4> */}
                    {/* <p className="text-gray-600 text-xs sm:text-sm break-all">contact@areamanager-simulation.com</p> */}
                    {/* <p className="text-gray-600 text-xs sm:text-sm break-all">support@areamanager-simulation.com</p> */}
                  {/* </div> */}
                {/* </div> */}

                {/* <div className="flex items-start gap-3 sm:gap-4">
                  <div className="bg-orange-600 p-2 sm:p-3 rounded-lg flex-shrink-0">
                    <Phone className="w-4 h-4 sm:w-6 sm:h-6 text-white" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h4 className="font-semibold text-gray-900 mb-1 text-sm sm:text-base">Phone</h4>
                    <p className="text-gray-600 text-xs sm:text-sm">+1 (555) 123-4567</p> */}
                    {/* <p className="text-gray-600">+1 (555) 987-6543</p> */}
                  {/* </div> */}
                {/* </div> */}

                {/* <div className="flex items-start gap-3 sm:gap-4"> */}
                  {/* <div className="bg-orange-600 p-3 rounded-lg">
                    <MapPin className="w-6 h-6 text-white" />
                  </div> */}
                  {/* <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Office</h4>
                    <p className="text-gray-600">
                      123 Business District<br />
                      Innovation Tower, Floor 15<br />
                      Business City, BC 12345
                    </p>
                  </div> */}
                {/* </div> */}

                {/* <div className="flex items-start gap-3 sm:gap-4"> */}
                  {/* <div className="bg-orange-600 p-3 rounded-lg">
                    <Clock className="w-6 h-6 text-white" />
                  </div> */}
                  {/* <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Business Hours</h4>
                    <p className="text-gray-600">
                      Monday - Friday: 9:00 AM - 6:00 PM<br />
                      Saturday: 10:00 AM - 4:00 PM<br />
                      Sunday: Closed
                    </p>
                  </div> */}
                {/* </div> */}
              {/* </div> */}
            {/* </div> */}
          {/* </section> */}

            {/* Support Options */}
            <section className="space-y-6 sm:space-y-8">
            <div className="bg-white rounded-2xl shadow-lg p-4 sm:p-6 md:p-8">
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-6">Need Immediate Help?</h3>
              <div className="space-y-3 sm:space-y-4">
                <div className="border border-gray-200 rounded-lg p-3 sm:p-4 hover:bg-gray-50 transition-colors">
                  <h4 className="font-semibold text-gray-900 mb-1 sm:mb-2 text-sm sm:text-base">24/7 Support Chat</h4>
                  <p className="text-gray-600 text-xs sm:text-sm">
                    Get instant help through our live chat support available around the clock.
                  </p>
                </div>
                
                <div className="border border-gray-200 rounded-lg p-3 sm:p-4 hover:bg-gray-50 transition-colors">
                  <h4 className="font-semibold text-gray-900 mb-1 sm:mb-2 text-sm sm:text-base">Knowledge Base</h4>
                  <p className="text-gray-600 text-xs sm:text-sm">
                    Find answers to common questions in our comprehensive documentation.
                  </p>
                </div>
                
                <div className="border border-gray-200 rounded-lg p-3 sm:p-4 hover:bg-gray-50 transition-colors">
                  <h4 className="font-semibold text-gray-900 mb-1 sm:mb-2 text-sm sm:text-base">Video Tutorials</h4>
                  <p className="text-gray-600 text-xs sm:text-sm">
                    Watch step-by-step guides to get the most out of our platform.
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Access */}
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-4 sm:p-6 md:p-8 text-white">
              <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4">Ready to Get Started?</h3>
              <p className="text-blue-100 mb-4 sm:mb-6 text-sm sm:text-base">
                Skip the wait and dive straight into our simulation platform.
              </p>
              <button
                onClick={() => navigate("/login")}
                className="bg-white text-blue-600 px-4 sm:px-6 py-2 sm:py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors text-sm sm:text-base"
              >
                Access Simulation
              </button>
            </div>
            </section>
        </div>
      </main>
    </div>
  );
};
