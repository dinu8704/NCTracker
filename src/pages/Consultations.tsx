
import React, { useState } from 'react';
import { FileText, Download, Eye, User, Calendar, Clock, ChevronDown } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';

interface Consultation {
  id: string;
  patientName: string;
  doctorName: string;
  date: string;
  time: string;
  type: string;
  status: 'completed' | 'pending' | 'cancelled';
  summary: string;
  diagnosis: string;
}

const Consultations: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [selectedConsultation, setSelectedConsultation] = useState<Consultation | null>(null);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarCollapsed(!isSidebarCollapsed);
  };

  const consultations: Consultation[] = [
    {
      id: 'CONS-001',
      patientName: 'Sarah Johnson',
      doctorName: 'Dr. Smith',
      date: '2024-01-10',
      time: '10:00 AM',
      type: 'General Consultation',
      status: 'completed',
      summary: 'Routine checkup with blood pressure monitoring and general health assessment.',
      diagnosis: 'Hypertension - Stage 1'
    },
    {
      id: 'CONS-002',
      patientName: 'Michael Brown',
      doctorName: 'Dr. Davis',
      date: '2024-01-08',
      time: '2:00 PM',
      type: 'Follow-up',
      status: 'completed',
      summary: 'Regular follow-up for diabetes management. Blood sugar levels stable.',
      diagnosis: 'Diabetes Type 2'
    },
    {
      id: 'CONS-003',
      patientName: 'Emily Wilson',
      doctorName: 'Dr. Johnson',
      date: '2024-01-05',
      time: '9:30 AM',
      type: 'Specialist Consultation',
      status: 'pending',
      summary: 'Patient reported severe headaches. Prescribed pain medication and recommended lifestyle changes.',
      diagnosis: 'Migraine'
    }
  ];

  const filteredConsultations = consultations.filter(consultation => {
    if (selectedFilter === 'all') return true;
    return consultation.status === selectedFilter;
  });

  const handleDownloadPDF = (consultationId: string) => {
    console.log(`Downloading PDF for consultation: ${consultationId}`);
    // PDF download logic would go here
  };

  const handleViewConsultation = (consultation: Consultation) => {
    setSelectedConsultation(consultation);
    setIsViewModalOpen(true);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex">      
      {/* Main content area */}
      <div className={`flex-1 flex flex-col min-w-0 transition-all duration-300`}>
        
        <div className="p-4 sm:p-6 lg:p-8">
          <div className="max-w-8xl mx-auto">
            {/* Header */}
            <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6 mb-6">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
                <div>
                  <h1 className="text-2xl font-bold text-gray-800 flex items-center">
                    <FileText className="w-6 h-6 mr-2 text-blue-600" />
                    Past Consultations
                  </h1>
                  <p className="text-gray-600 mt-1">View and download your consultation summaries</p>
                </div>
                <div className="flex justify-end">
                <div className="relative">
                  <select
                    value={selectedFilter}
                    onChange={(e) => setSelectedFilter(e.target.value)}
                    className="appearance-none border border-gray-300 rounded-lg px-4 py-2 pr-8 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
                  >
                    <option value="all">All Consultations</option>
                    <option value="completed">Completed</option>
                    <option value="pending">Pending</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                  <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                </div>
              </div>
              </div>

              {/* Filter Dropdown */}
              {/* <div className="flex justify-end">
                <div className="relative">
                  <select
                    value={selectedFilter}
                    onChange={(e) => setSelectedFilter(e.target.value)}
                    className="appearance-none border border-gray-300 rounded-lg px-4 py-2 pr-8 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
                  >
                    <option value="all">All Consultations</option>
                    <option value="completed">Completed</option>
                    <option value="pending">Pending</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                  <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                </div>
              </div> */}
            </div>

            {/* Consultations List */}
            <div className="space-y-4">
              {filteredConsultations.map((consultation) => (
                <div
                  key={consultation.id}
                  className="bg-white rounded-xl shadow-md border border-gray-100 p-6"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <h3 className="text-xl font-semibold text-gray-800">
                        {consultation.patientName}
                      </h3>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(consultation.status)}`}>
                        {consultation.status.charAt(0).toUpperCase() + consultation.status.slice(1)}
                      </span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <button
                        onClick={() => handleDownloadPDF(consultation.id)}
                        className="flex items-center space-x-2 px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors text-sm font-medium border border-blue-200"
                      >
                        <Download className="w-4 h-4" />
                        <span>Download</span>
                      </button>
                      <button 
                        onClick={() => handleViewConsultation(consultation)}
                        className="flex items-center space-x-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors text-sm font-medium"
                      >
                        <Eye className="w-4 h-4" />
                        <span>View Details</span>
                      </button>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600 mb-4">
                    <div className="flex items-center">
                      <User className="w-4 h-4 mr-2 text-blue-500" />
                      {consultation.doctorName}
                    </div>
                    <div className="flex items-center">
                      <Calendar className="w-4 h-4 mr-2 text-green-500" />
                      {consultation.date}
                    </div>
                    <div className="flex items-center">
                      <Clock className="w-4 h-4 mr-2 text-orange-500" />
                      {consultation.time}
                    </div>
                  </div>

                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-800 mb-1">Consultation Type</h4>
                    <p className="text-gray-600">{consultation.type}</p>
                  </div>

                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-800 mb-1">Summary</h4>
                    <p className="text-gray-600">{consultation.summary}</p>
                  </div>

                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-800 mb-1">Diagnosis</h4>
                    <p className="text-blue-600 font-medium">{consultation.diagnosis}</p>
                  </div>

                  <p className="text-sm text-gray-500">
                    Consultation ID: {consultation.id}
                  </p>
                </div>
              ))}
            </div>

            {filteredConsultations.length === 0 && (
              <div className="bg-white rounded-xl shadow-md border border-gray-100 p-12 text-center">
                <FileText className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                <p className="text-lg font-medium text-gray-600 mb-2">No consultations found</p>
                <p className="text-sm text-gray-500">Try adjusting your filter criteria</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* View Details Modal */}
      {isViewModalOpen && selectedConsultation && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-gray-800">Consultation Details</h2>
                <button
                  onClick={() => setIsViewModalOpen(false)}
                  className="text-gray-400 hover:text-gray-600 text-2xl"
                >
                  ×
                </button>
              </div>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <h3 className="font-semibold text-gray-800 mb-2">Patient Information</h3>
                <p className="text-gray-600">Name: {selectedConsultation.patientName}</p>
                <p className="text-gray-600">Doctor: {selectedConsultation.doctorName}</p>
                <p className="text-gray-600">Date: {selectedConsultation.date} at {selectedConsultation.time}</p>
                <p className="text-gray-600">Type: {selectedConsultation.type}</p>
                <div className="mt-2">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(selectedConsultation.status)}`}>
                    {selectedConsultation.status.charAt(0).toUpperCase() + selectedConsultation.status.slice(1)}
                  </span>
                </div>
              </div>
              
              <div>
                <h3 className="font-semibold text-gray-800 mb-2">Summary</h3>
                <p className="text-gray-600">{selectedConsultation.summary}</p>
              </div>
              
              <div>
                <h3 className="font-semibold text-gray-800 mb-2">Diagnosis</h3>
                <p className="text-blue-600 font-medium">{selectedConsultation.diagnosis}</p>
              </div>
              
              <div>
                <h3 className="font-semibold text-gray-800 mb-2">Consultation ID</h3>
                <p className="text-gray-600">{selectedConsultation.id}</p>
              </div>
            </div>
            <div className="p-6 border-t border-gray-200 flex justify-end space-x-3">
              <button
                onClick={() => handleDownloadPDF(selectedConsultation.id)}
                className="flex items-center space-x-2 px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors text-sm font-medium border border-blue-200"
              >
                <Download className="w-4 h-4" />
                <span>Download PDF</span>
              </button>
              <button
                onClick={() => setIsViewModalOpen(false)}
                className="px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg transition-colors text-sm font-medium"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Consultations;
