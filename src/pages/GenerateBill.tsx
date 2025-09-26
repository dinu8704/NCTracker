import React from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, Palette, Download, Eye } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const GenerateBill: React.FC = () => {
  const navigate = useNavigate();

  const invoiceDesigns = [
    {
      id: 1,
      name: "Professional Blue",
      description: "Clean and professional design with blue accents",
      preview: "bg-gradient-to-r from-blue-500 to-blue-600",
      features: ["Company Logo", "Detailed Line Items", "Tax Calculations", "Payment Terms"]
    },
    {
      id: 2,
      name: "Modern Green",
      description: "Contemporary design with green color scheme",
      preview: "bg-gradient-to-r from-green-500 to-green-600",
      features: ["Minimalist Layout", "QR Code Support", "Multiple Currencies", "Custom Branding"]
    },
    {
      id: 3,
      name: "Corporate Gray",
      description: "Traditional corporate style in grayscale",
      preview: "bg-gradient-to-r from-gray-500 to-gray-600",
      features: ["Formal Layout", "Detailed Headers", "Itemized Billing", "Terms & Conditions"]
    },
    {
      id: 4,
      name: "Creative Orange",
      description: "Vibrant and creative design with orange highlights",
      preview: "bg-gradient-to-r from-orange-500 to-orange-600",
      features: ["Creative Typography", "Visual Elements", "Brand Colors", "Custom Fields"]
    },
    {
      id: 5,
      name: "Elegant Purple",
      description: "Sophisticated purple-themed invoice design",
      preview: "bg-gradient-to-r from-purple-500 to-purple-600",
      features: ["Elegant Styling", "Premium Look", "Advanced Layout", "Digital Signature"]
    },
    {
      id: 6,
      name: "Simple Classic",
      description: "Clean and simple black and white design",
      preview: "bg-gradient-to-r from-slate-500 to-slate-600",
      features: ["Minimal Design", "Easy to Print", "Standard Format", "Universal Compatible"]
    }
  ];

  const handleCreateInvoice = (designId: number) => {
    navigate(`/bill-invoice?design=${designId}`);
  };

  return (
    <div className="flex-1 bg-gradient-to-br from-blue-50 to-indigo-100 p-4 sm:p-6 lg:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6 mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center">
                <FileText className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-800">Generate Bill</h1>
                <p className="text-gray-600">Choose from our professional invoice templates</p>
              </div>
            </div>
            <Button 
              onClick={() => navigate('/invoice')}
              variant="outline"
              className="border-blue-500 text-blue-600 hover:bg-blue-50"
            >
              <Eye className="w-4 h-4 mr-2" />
              View All Invoices
            </Button>
          </div>
        </div>

        {/* Invoice Design Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {invoiceDesigns.map((design) => (
            <Card key={design.id} className="hover:shadow-lg transition-shadow duration-300 border-gray-200">
              <CardHeader className="pb-3">
                <div className={`w-full h-32 rounded-lg ${design.preview} flex items-center justify-center mb-4`}>
                  <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4 text-white text-center">
                    <FileText className="w-8 h-8 mx-auto mb-2" />
                    <p className="text-sm font-medium">Invoice Preview</p>
                  </div>
                </div>
                <CardTitle className="text-lg font-semibold text-gray-800">
                  {design.name}
                </CardTitle>
                <CardDescription className="text-gray-600">
                  {design.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 mb-4">
                  <h4 className="font-medium text-gray-700 flex items-center">
                    <Palette className="w-4 h-4 mr-2" />
                    Features:
                  </h4>
                  <ul className="space-y-1">
                    {design.features.map((feature, index) => (
                      <li key={index} className="text-sm text-gray-600 flex items-center">
                        <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex space-x-2">
                  <Button 
                    onClick={() => handleCreateInvoice(design.id)}
                    className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700"
                  >
                    <FileText className="w-4 h-4 mr-2" />
                    Create Invoice
                  </Button>
                  <Button variant="outline" size="sm">
                    <Download className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-8 bg-white rounded-xl shadow-md border border-gray-100 p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-3">Why Choose Our Invoice Templates?</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <Palette className="w-6 h-6 text-blue-600" />
              </div>
              <h4 className="font-medium text-gray-700">Professional Design</h4>
              <p className="text-sm text-gray-600">Beautiful, professional templates that reflect your brand</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <FileText className="w-6 h-6 text-green-600" />
              </div>
              <h4 className="font-medium text-gray-700">Easy Customization</h4>
              <p className="text-sm text-gray-600">Fully customizable fields and branding options</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <Download className="w-6 h-6 text-purple-600" />
              </div>
              <h4 className="font-medium text-gray-700">Multiple Formats</h4>
              <p className="text-sm text-gray-600">Export as PDF, print, or share digitally</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GenerateBill;
