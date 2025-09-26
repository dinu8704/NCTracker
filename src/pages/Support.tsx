
import React, { useState } from 'react';
import { HelpCircle, Phone, Mail, MessageSquare, Book, Video, Search, ChevronRight } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';

const Support: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarCollapsed(!isSidebarCollapsed);
  };

  const contactOptions = [
    {
      icon: Phone,
      title: 'Phone Support',
      description: 'Call us for immediate assistance',
      contact: '+1 (800) 123-4567',
      hours: 'Mon-Fri, 9 AM - 6 PM EST'
    },
    {
      icon: Mail,
      title: 'Email Support',
      description: 'Send us an email and we\'ll respond within 24 hours',
      contact: 'support@healthcare.com',
      hours: '24/7 Response'
    },
    {
      icon: MessageSquare,
      title: 'Live Chat',
      description: 'Chat with our support team in real-time',
      contact: 'Start Chat',
      hours: 'Available now'
    },
    {
      icon: HelpCircle,
      title: 'FAQ',
      description: 'Find answers to commonly asked questions',
      contact: 'Browse FAQ',
      hours: 'Self-service'
    }
  ];

  const helpCategories = [
    {
      icon: Book,
      title: 'Getting Started',
      description: 'Learn the basics of using our healthcare platform',
      articles: ['How to book an appointment', 'Setting up your profile', 'Understanding your dashboard']
    },
    {
      icon: MessageSquare,
      title: 'AI Assistant',
      description: 'Get help with our AI-powered health assistant',
      articles: ['How to chat with AI', 'Understanding AI responses', 'AI consultation process']
    },
    {
      icon: HelpCircle,
      title: 'Account & Billing',
      description: 'Manage your account settings and billing information',
      articles: ['Update payment method', 'View billing history', 'Cancel subscription']
    },
    {
      icon: Video,
      title: 'Telemedicine',
      description: 'Video consultations and remote healthcare services',
      articles: ['Preparing for video calls', 'Technical requirements', 'Troubleshooting video issues']
    }
  ];

  const faqItems = [
    {
      question: 'How do I schedule an appointment?',
      answer: 'You can schedule an appointment by clicking on the "Appointments" menu and selecting "New Appointment". Choose your preferred doctor, date, and time.'
    },
    {
      question: 'Is my medical data secure?',
      answer: 'Yes, we use industry-standard encryption and security measures to protect your medical data. All information is stored securely and only accessible by authorized healthcare providers.'
    },
    {
      question: 'How does the AI assistant work?',
      answer: 'Our AI assistant analyzes your symptoms and medical history to provide preliminary health insights. It\'s designed to support, not replace, professional medical advice.'
    },
    {
      question: 'Can I cancel or reschedule appointments?',
      answer: 'Yes, you can cancel or reschedule appointments up to 24 hours before the scheduled time through your appointments dashboard.'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex">
      {/* Main content area */}
      <div className={`flex-1 flex flex-col min-w-0 transition-all duration-300 `}>
        
        <div className="p-4 sm:p-6 lg:p-8">
          <div className="max-w-8xl mx-auto">
            {/* Header */}
            <div className="text-center mb-12">
              <h1 className="text-4xl font-bold text-gray-800 mb-4">How can we help you?</h1>
              <p className="text-xl text-gray-600 mb-8">Find answers to your questions and get the support you need</p>
              
              {/* Search */}
              <div className="relative max-w-2xl mx-auto">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search for help..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 text-lg border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
                />
              </div>
            </div>

            {/* Contact Options - 4 cards in single row */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Contact Support</h2>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                {contactOptions.map((option, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-xl shadow-md border border-gray-100 p-6 hover:shadow-lg transition-all duration-200 cursor-pointer group"
                  >
                    <div className="text-center">
                      <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                        <option.icon className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="text-lg font-semibold text-gray-800 mb-2">{option.title}</h3>
                      <p className="text-sm text-gray-600 mb-4">{option.description}</p>
                      <div className="text-blue-600 font-medium">{option.contact}</div>
                      <div className="text-xs text-gray-500 mt-1">{option.hours}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Help Categories - 2 cards */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Browse Help Topics</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {helpCategories.map((category, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-xl shadow-md border border-gray-100 p-6 hover:shadow-lg transition-all duration-200"
                  >
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-green-600 rounded-lg flex items-center justify-center flex-shrink-0">
                        <category.icon className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-800 mb-2">{category.title}</h3>
                        <p className="text-gray-600 mb-4">{category.description}</p>
                        <div className="space-y-2">
                          {category.articles.map((article, articleIndex) => (
                            <div
                              key={articleIndex}
                              className="flex items-center justify-between p-2 hover:bg-gray-50 rounded-lg cursor-pointer group"
                            >
                              <span className="text-sm text-gray-700">{article}</span>
                              <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-blue-500" />
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* FAQ Section */}
            <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Frequently Asked Questions</h2>
              <div className="space-y-4">
                {faqItems.map((faq, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-4">
                    <h3 className="font-semibold text-gray-800 mb-2">{faq.question}</h3>
                    <p className="text-gray-600">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Support;
