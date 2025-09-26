import React, { useState } from 'react';
import { User, FileText, Clock, MessageSquare, Upload, Download, Calendar } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';

const UserProfile: React.FC = () => {
  const [activeTab, setActiveTab] = useState('personal');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarCollapsed(!isSidebarCollapsed);
  };

  const tabs = [
    { id: 'personal', label: 'Personal Info', icon: User },
    { id: 'documents', label: 'Documents', icon: FileText },
    { id: 'history', label: 'Medical History', icon: Clock },
    { id: 'conversations', label: 'Conversations', icon: MessageSquare },
    { id: 'timeline', label: 'Summary Timeline', icon: Calendar }
  ];

  const renderPersonalInfo = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
          <input
            type="text"
            defaultValue="John Doe"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
          <input
            type="email"
            defaultValue="john@example.com"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            disabled
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Age</label>
          <input
            type="number"
            defaultValue="32"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Gender</label>
          <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
          <input
            type="tel"
            defaultValue="+1 (555) 123-4567"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Date of Birth</label>
          <input
            type="date"
            defaultValue="1992-01-15"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            disabled
          />
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Address</label>
        <textarea
          rows={3}
          defaultValue="123 Main Street, Anytown, ST 12345"
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        />
      </div>
      <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-colors">
        Save Changes
      </button>
    </div>
  );

  const renderDocuments = () => (
    <div className="space-y-6">
      <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
        <Upload className="w-12 h-12 mx-auto mb-4 text-gray-400" />
        <p className="text-gray-600 mb-2">Upload your medical documents</p>
        <p className="text-sm text-gray-500 mb-4">PDFs, images, and reports accepted</p>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors">
          Choose Files
        </button>
      </div>

      <div className="space-y-3">
        <h3 className="font-semibold text-gray-800">Uploaded Documents</h3>
        {['Lab Report - Jan 2024.pdf', 'X-Ray - Dec 2023.jpg', 'Prescription - Nov 2023.pdf'].map((doc, index) => (
          <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
            <div className="flex items-center space-x-3">
              <FileText className="w-5 h-5 text-blue-500" />
              <span className="text-sm font-medium">{doc}</span>
            </div>
            <button className="text-blue-600 hover:text-blue-800 text-sm">
              <Download className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );

  const renderMedicalHistory = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Blood Type</label>
          <input
            type="text"
            defaultValue="O+"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Emergency Contact</label>
          <input
            type="text"
            defaultValue="Jane Doe - (555) 987-6543"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Allergies</label>
        <textarea
          rows={3}
          defaultValue="Penicillin, Shellfish"
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Current Medications</label>
        <textarea
          rows={3}
          defaultValue="Lisinopril 10mg daily, Metformin 500mg twice daily"
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Medical Conditions</label>
        <textarea
          rows={3}
          defaultValue="Hypertension, Type 2 Diabetes"
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        />
      </div>

      <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-colors">
        Update Medical History
      </button>
    </div>
  );

  const renderConversations = () => (
    <div className="space-y-4">
      <div className="text-center text-gray-500 py-8">
        <MessageSquare className="w-16 h-16 mx-auto mb-4 text-gray-300" />
        <p className="text-lg font-medium text-gray-600 mb-2">No conversations yet</p>
        <p className="text-sm">Start chatting with our AI assistant to see your conversation history here</p>
      </div>
    </div>
  );

  const renderTimeline = () => (
    <div className="space-y-6">
      <div className="space-y-4">
        {[
          { date: '2024-01-15', event: 'Appointment with Dr. Smith', type: 'appointment' },
          { date: '2024-01-10', event: 'Lab results received', type: 'result' },
          { date: '2024-01-05', event: 'Prescription updated', type: 'prescription' },
          { date: '2023-12-20', event: 'Annual checkup completed', type: 'checkup' }
        ].map((item, index) => (
          <div key={index} className="flex items-start space-x-4 p-4 border border-gray-200 rounded-lg">
            <div className="w-3 h-3 bg-blue-500 rounded-full mt-2"></div>
            <div className="flex-1">
              <p className="font-medium text-gray-800">{item.event}</p>
              <p className="text-sm text-gray-500">{item.date}</p>
            </div>
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${item.type === 'appointment' ? 'bg-blue-100 text-blue-800' :
                item.type === 'result' ? 'bg-green-100 text-green-800' :
                  item.type === 'prescription' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-purple-100 text-purple-800'
              }`}>
              {item.type}
            </span>
          </div>
        ))}
      </div>
    </div>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'personal': return renderPersonalInfo();
      case 'documents': return renderDocuments();
      case 'history': return renderMedicalHistory();
      case 'conversations': return renderConversations();
      case 'timeline': return renderTimeline();
      default: return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex">
      {/* Main content area */}
      <div className={`flex-1 flex flex-col min-w-0 transition-all duration-300 `}>

        <div className="p-4 sm:p-6 lg:p-8">
          <div className="max-w-8xl mx-auto">
            <div className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden">
              {/* Header */}
              <div className="p-6 border-b border-gray-200">
                <h1 className="text-2xl font-bold text-gray-800">User Profile</h1>
                <p className="text-gray-600 mt-1">Manage your personal information and medical data</p>
              </div>

              {/* Tabs */}
              <div className="border-b border-gray-200">
                <div className="flex overflow-x-auto">
                  {tabs.map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex items-center space-x-2 px-6 py-4 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${activeTab === tab.id
                          ? 'border-blue-500 text-blue-600'
                          : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                        }`}
                    >
                      <tab.icon className="w-4 h-4" />
                      <span>{tab.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Tab Content */}
              <div className="p-6">
                {renderTabContent()}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
