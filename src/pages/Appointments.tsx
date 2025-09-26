
import React, { useState } from 'react';
import { Calendar, Clock, User, MapPin, Plus, Filter, Search } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const Appointments: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const appointments = [
    {
      id: 1,
      title: 'Crop Consultation',
      client: 'Green Valley Farm',
      date: '2024-01-15',
      time: '10:00 AM',
      duration: '1 hour',
      status: 'confirmed',
      location: 'Farm Site Visit',
      type: 'consultation'
    },
    {
      id: 2,
      title: 'Soil Testing Review',
      client: 'Sunrise Agriculture',
      date: '2024-01-15',
      time: '2:00 PM',
      duration: '45 mins',
      status: 'pending',
      location: 'Office',
      type: 'review'
    },
    {
      id: 3,
      title: 'Equipment Maintenance',
      client: 'Metro Agri Center',
      date: '2024-01-16',
      time: '9:00 AM',
      duration: '2 hours',
      status: 'confirmed',
      location: 'Equipment Yard',
      type: 'maintenance'
    },
    {
      id: 4,
      title: 'Harvest Planning',
      client: 'City Farm Co.',
      date: '2024-01-16',
      time: '3:30 PM',
      duration: '1.5 hours',
      status: 'completed',
      location: 'Conference Room',
      type: 'planning'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'completed': return 'bg-blue-100 text-blue-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'consultation': return 'bg-purple-100 text-purple-800';
      case 'review': return 'bg-orange-100 text-orange-800';
      case 'maintenance': return 'bg-red-100 text-red-800';
      case 'planning': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="flex-1 bg-gradient-to-br from-blue-50 to-indigo-100 p-4 sm:p-6 lg:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6 mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center">
                <Calendar className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-800">Appointments</h1>
                <p className="text-gray-600">Manage your agricultural consultations and visits</p>
              </div>
            </div>
            <Button className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700">
              <Plus className="w-4 h-4 mr-2" />
              New Appointment
            </Button>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search appointments..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
          <Button variant="outline" className="flex items-center space-x-2">
            <Filter className="w-4 h-4" />
            <span>Filter</span>
          </Button>
        </div>

        {/* Appointments Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {appointments.map((appointment) => (
            <Card key={appointment.id} className="hover:shadow-lg transition-all duration-200 cursor-pointer border-gray-100 hover:border-blue-200">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-lg font-semibold text-gray-800">
                      {appointment.title}
                    </CardTitle>
                    <CardDescription className="flex items-center mt-1">
                      <User className="w-4 h-4 mr-1" />
                      {appointment.client}
                    </CardDescription>
                  </div>
                  <div className="flex flex-col space-y-2">
                    <Badge className={getStatusColor(appointment.status)}>
                      {appointment.status}
                    </Badge>
                    <Badge className={getTypeColor(appointment.type)}>
                      {appointment.type}
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center text-gray-600">
                  <Calendar className="w-4 h-4 mr-2" />
                  <span className="text-sm">{appointment.date}</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <Clock className="w-4 h-4 mr-2" />
                  <span className="text-sm">{appointment.time} ({appointment.duration})</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <MapPin className="w-4 h-4 mr-2" />
                  <span className="text-sm">{appointment.location}</span>
                </div>
                <div className="flex space-x-2 pt-3 border-t border-gray-100">
                  <Button size="sm" variant="outline" className="flex-1">
                    Edit
                  </Button>
                  <Button size="sm" variant="outline" className="flex-1">
                    Reschedule
                  </Button>
                  <Button size="sm" variant="outline" className="text-red-600 hover:text-red-700">
                    Cancel
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Empty State */}
        {appointments.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Calendar className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-600 mb-2">No appointments scheduled</h3>
            <p className="text-gray-500 mb-6">Create your first appointment to get started</p>
            <Button className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700">
              <Plus className="w-4 h-4 mr-2" />
              Schedule Appointment
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Appointments;
