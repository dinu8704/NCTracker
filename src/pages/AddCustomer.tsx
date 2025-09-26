
import React, { useEffect, useState } from 'react';
import { Button } from "@/components/ui/button";
import { UserPlus, ArrowLeft, Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { addCustomer } from '@/services/customers';
import locations from '@/services/villageList.json'; 

const AddCustomer: React.FC = () => {
  const navigate = useNavigate();
  let todayDTM = new Date().toLocaleString();
  const [isLoading, setIsLoading] = useState(false);
  const handleEmptyFields = { first_name : '', middle_name : '', last_name : '', email_id : '', phone_no : '', village_name : '', city_name : '', state_name : '', zip_code : '', dob : '', gender : 'Male', status : 'Admin', created_dtm : todayDTM }

  const [formData, setFormData] = useState(handleEmptyFields);


  // Reset location fields when village name changes
  const resetLocationFields = (updatedForm) => ({
    ...updatedForm,
    city_name: "",
    state_name: "",
    zip_code: ""
  });
  const handleChange = (value) => {
    let updatedForm = { ...formData, village_name: value };
    if (value) {
      const match = locations.find(
        loc => loc.village.toLowerCase() === value.trim().toLowerCase()
      );

      updatedForm = match
        ? { ...updatedForm, city_name: match.city, state_name: match.state, zip_code: match.zipcode }
        : resetLocationFields(updatedForm);
    } else {
      updatedForm = resetLocationFields(updatedForm);
    }

    setFormData(updatedForm);
  };

  const handleInputChange = (field: string, value: string) => {
    if (field === 'village_name') {
      if(value.length > 3) {
        handleChange(value);
      }
    }
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  // Handle form submission
  const addData = async () => {
    todayDTM = new Date().toLocaleString();
    try {
     const response = await addCustomer(formData);
     console.log(response);
     if (response !== 0) {
       alert('Customer added successfully!');
      //  navigate('/customers');
     } else {
       alert('Failed to add customer. Please try again.');
     }
    } catch (error) {
      console.error("Error fetching customers:", error);
    } finally {
      setFormData(handleEmptyFields);
      setIsLoading(false);
    }
  }

  const handleSubmit = async () => {
    if(!formData.first_name || !formData.last_name || !formData.phone_no || !formData.village_name) {
      alert('Please fill in all required fields.');
      return;
    }
    if(formData.first_name.length < 3 || formData.last_name.length < 3 || formData.phone_no.length != 10 || formData.village_name.length < 3 ) {
      if (formData.first_name.length < 3) {
        alert('First name must be at least 3 characters long.');
        return
      }
      if (formData.last_name.length < 3) {
        alert('Last name must be at least 3 characters long.');
        return;
      } 
      if (formData.phone_no.length != 10) {
        alert('Phone number must be exactly 10 digits.');
        return;
      }
      if (formData.village_name.length < 3) {
        alert('Village name must be at least 3 characters long.');
        return;
      }
    }
    console.log('Customer data:', formData);
    setIsLoading(true);
    // Here you would typically send the data to your backend
    // navigate('/customers');
    setTimeout(() => {
      addData();
    }, 2000);
    // addData();
  };

  return (
    <div className="flex-1 bg-gradient-to-br from-blue-50 to-indigo-100 p-4 sm:p-6 lg:p-6">
      <div className="max-w-8xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center">
                <UserPlus className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-800">Add New Customer</h1>
                <p className="text-gray-600">Create a new customer profile</p>
              </div>
            </div>
            <Button variant="outline" onClick={() => navigate('/customers')} className="flex items-center space-x-2">
            <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Customers
            </Button>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden">
          {/* Header */}
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-2xl font-bold text-gray-700">Basic Information</h2>
            <p className="text-gray-600 mt-1">Enter the customer's basic details</p>
          </div>
          <div className="space-y-6 p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-800 mb-2">First Name *</label>
                <input
                  type="text"
                  value={formData.first_name}
                  onChange={(e) => handleInputChange('first_name', e.target.value)}
                  placeholder="Enter customer first name"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Middle Name</label>
                <input
                  type="text"
                  value={formData.middle_name}
                  onChange={(e) => handleInputChange('middle_name', e.target.value)}
                  placeholder="Enter customer middle name"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Last Name *</label>
                <input
                  type="text"
                  value={formData.last_name}
                  onChange={(e) => handleInputChange('last_name', e.target.value)}
                  placeholder="Enter customer last name"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  required
                />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number *</label>
                <input
                  type="number"
                  value={formData.phone_no}
                  onChange={(e) => handleInputChange('phone_no', e.target.value)}
                  placeholder="Enter phone number"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email ID</label>
                <input
                  type="email"
                  value={formData.email_id}
                  onChange={(e) => handleInputChange('email_id', e.target.value)}
                  placeholder="Enter email address"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-4 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Village Name *</label>
                <input
                  type="text"
                  value={formData.village_name}
                  onChange={(e) => handleInputChange('village_name', e.target.value)}
                  placeholder="Enter village name"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">City</label>
                <input
                  type="text"
                  value={formData.city_name}
                  onChange={(e) => handleInputChange('city_name', e.target.value)}
                  placeholder="Enter city name"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">State</label>
                <input
                  type="ext"
                  value={formData.state_name}
                  onChange={(e) => handleInputChange('state_name', e.target.value)}
                  placeholder="Enter state name"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Zip Code</label>
                <input
                  type="text"
                  value={formData.zip_code}
                  onChange={(e) => handleInputChange('zip_code', e.target.value)}
                  placeholder="Enter zip code"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>
          </div>
        </div>
          <div className="flex justify-end space-x-4 mt-4 mb-6">
            <Button type="button" variant="outline" onClick={() => navigate('/customers')}>
              Cancel
            </Button>
            <Button onClick={() => handleSubmit()} type="submit" className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700">
              {isLoading && <Loader2 className="h-5 w-5 animate-spin" />}
              {!isLoading && <UserPlus className="w-6 h-6 text-white" />}
              Create Customer
            </Button>
          </div>
      </div>
    </div>
  );
};

export default AddCustomer;