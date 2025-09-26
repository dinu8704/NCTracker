import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Minus, FileText, Download, Eye, Trash2 } from 'lucide-react';
interface InvoiceItem {
  id: string;
  service: string;
  description: string;
  qty: string;
  rate: string;
  amount: string;
}
const BillInvoice: React.FC = () => {
  const [invoiceData, setInvoiceData] = useState({
    // Company Details
    companyName: 'Your Company Logo',
    businessName: 'Business Name',
    streetAddress1: 'Street Address Line 01',
    streetAddress2: 'Street Address Line 02',
    phone: '+1 (999)-999-9999',
    email: 'Email Address',
    website: 'Website',
    // Invoice Details
    invoiceNumber: '0000',
    dateOfIssue: '',
    dueDate: '',
    // Customer Details
    customerName: 'CUSTOMER NAME',
    customerStreetAddress1: 'Street Address Line 01',
    customerStreetAddress2: 'Street Address Line 02',
    // Terms and Conditions
    terms: 'Text Here',
    conditions: 'Text Here',
    // Tax and Totals
    subtotal: 0,
    discount: 0,
    taxRate: 6,
    tax: 0,
    total: 0
  });
  const [items, setItems] = useState<InvoiceItem[]>([{
    id: '1',
    service: 'Placeholder',
    description: 'Text',
    qty: '000',
    rate: '000',
    amount: '000'
  }]);
  const navigate = useNavigate();
  const addItem = () => {
    const newItem: InvoiceItem = {
      id: Date.now().toString(),
      service: 'Placeholder',
      description: 'Text',
      qty: '000',
      rate: '000',
      amount: '000'
    };
    setItems([...items, newItem]);
  };
  const removeItem = (id: string) => {
    if (items.length > 1) {
      setItems(items.filter(item => item.id !== id));
    }
  };
  const updateItem = (id: string, field: keyof InvoiceItem, value: string) => {
    setItems(items.map(item => {
      if (item.id === id) {
        const updatedItem = {
          ...item,
          [field]: value
        };

        // Calculate amount if qty or rate changes
        if (field === 'qty' || field === 'rate') {
          const qty = parseFloat(field === 'qty' ? value : item.qty) || 0;
          const rate = parseFloat(field === 'rate' ? value : item.rate) || 0;
          updatedItem.amount = (qty * rate).toFixed(2);
        }
        return updatedItem;
      }
      return item;
    }));
  };
  const calculateTotals = () => {
    const subtotal = items.reduce((sum, item) => sum + (parseFloat(item.amount) || 0), 0);
    const discountAmount = subtotal * invoiceData.discount / 100;
    const taxableAmount = subtotal - discountAmount;
    const tax = taxableAmount * invoiceData.taxRate / 100;
    const total = taxableAmount + tax;
    setInvoiceData(prev => ({
      ...prev,
      subtotal: subtotal,
      tax: tax,
      total: total
    }));
  };
  React.useEffect(() => {
    calculateTotals();
  }, [items, invoiceData.discount, invoiceData.taxRate]);
  const handleInputChange = (field: string, value: string | number) => {
    setInvoiceData(prev => ({
      ...prev,
      [field]: value
    }));
  };
  const handleGenerateInvoice = () => {
    const params = new URLSearchParams({
      companyName: invoiceData.companyName,
      businessName: invoiceData.businessName,
      streetAddress1: invoiceData.streetAddress1,
      phone: invoiceData.phone,
      email: invoiceData.email,
      website: invoiceData.website,
      invoiceNumber: invoiceData.invoiceNumber,
      dateOfIssue: invoiceData.dateOfIssue,
      dueDate: invoiceData.dueDate,
      customerName: invoiceData.customerName,
      customerStreetAddress1: invoiceData.customerStreetAddress1,
      subtotal: invoiceData.subtotal.toString(),
      tax: invoiceData.tax.toString(),
      total: invoiceData.total.toString(),
      items: encodeURIComponent(JSON.stringify(items))
    });
    navigate(`/invoice-preview?${params.toString()}`);
  };
  return <div className="flex-1 bg-gradient-to-br from-blue-50 to-indigo-100 p-4 sm:p-6 lg:p-6">
      <div className="max-w-8xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6 mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center">
                <FileText className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-800">Create Invoice</h1>
                <p className="text-gray-600">Fill in the details to generate your invoice</p>
              </div>
            </div>
            <div className="flex space-x-2">
              <Button variant="outline">
                <Eye className="w-4 h-4 mr-2" />
                Preview
              </Button>
              <Button onClick={handleGenerateInvoice} className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700">
                <Download className="w-4 h-4 mr-2" />
                Generate Invoice
              </Button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Form Section */}
          <div className="space-y-6">

            {/* Customer Information */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Bill To</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="customerName">Customer Name</Label>
                  <Input id="customerName" value={invoiceData.customerName} onChange={e => handleInputChange('customerName', e.target.value)} />
                </div>
                <div>
                  <Label htmlFor="customerStreetAddress1">Street Address Line 01</Label>
                  <Input id="customerStreetAddress1" value={invoiceData.customerStreetAddress1} onChange={e => handleInputChange('customerStreetAddress1', e.target.value)} />
                </div>
                <div>
                  <Label htmlFor="customerStreetAddress2">Street Address Line 02</Label>
                  <Input id="customerStreetAddress2" value={invoiceData.customerStreetAddress2} onChange={e => handleInputChange('customerStreetAddress2', e.target.value)} />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Invoice Items and Preview */}
          <div className="space-y-6">
            {/* Items/Services */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-lg">Items/Services</CardTitle>
                    <CardDescription>Add products or services to your invoice</CardDescription>
                  </div>
                  <Button onClick={addItem} size="sm" className="bg-green-600 hover:bg-green-700">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Item
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {items.map((item, index) => <div key={item.id} className="border rounded-lg p-4 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="font-medium text-sm text-gray-700">Item {index + 1}</span>
                        {items.length > 1 && <Button onClick={() => removeItem(item.id)} size="sm" variant="outline" className="text-red-600 hover:text-red-700 hover:bg-red-50">
                            <Trash2 className="w-4 h-4" />
                          </Button>}
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <Label htmlFor={`service-${item.id}`}>Service/Item</Label>
                          <Input id={`service-${item.id}`} value={item.service} onChange={e => updateItem(item.id, 'service', e.target.value)} />
                        </div>
                        <div>
                          <Label htmlFor={`description-${item.id}`}>Description</Label>
                          <Input id={`description-${item.id}`} value={item.description} onChange={e => updateItem(item.id, 'description', e.target.value)} />
                        </div>
                      </div>
                      <div className="grid grid-cols-3 gap-3">
                        <div>
                          <Label htmlFor={`qty-${item.id}`}>QTY/HRS</Label>
                          <Input id={`qty-${item.id}`} type="number" value={item.qty} onChange={e => updateItem(item.id, 'qty', e.target.value)} />
                        </div>
                        <div>
                          <Label htmlFor={`rate-${item.id}`}>Rate</Label>
                          <Input id={`rate-${item.id}`} type="number" step="0.01" value={item.rate} onChange={e => updateItem(item.id, 'rate', e.target.value)} />
                        </div>
                        <div>
                          <Label htmlFor={`amount-${item.id}`}>Amount</Label>
                          <Input id={`amount-${item.id}`} value={item.amount} readOnly className="bg-gray-50" />
                        </div>
                      </div>
                    </div>)}
                </div>
              </CardContent>
            </Card>

            {/* Totals */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Invoice Totals</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span className="font-medium">{invoiceData.subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Discount:</span>
                  <div className="flex items-center space-x-2">
                    <Input type="number" value={invoiceData.discount} onChange={e => handleInputChange('discount', parseFloat(e.target.value) || 0)} className="w-20" />
                    <span>%</span>
                    <span className="font-medium">-{(invoiceData.subtotal * invoiceData.discount / 100).toFixed(2)}</span>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span>Tax Rate:</span>
                  <div className="flex items-center space-x-2">
                    <Input type="number" value={invoiceData.taxRate} onChange={e => handleInputChange('taxRate', parseFloat(e.target.value) || 0)} className="w-20" />
                    <span>%</span>
                  </div>
                </div>
                <div className="flex justify-between">
                  <span>Tax:</span>
                  <span className="font-medium">{invoiceData.tax.toFixed(2)}</span>
                </div>
                <div className="border-t pt-2">
                  <div className="flex justify-between text-lg font-bold">
                    <span>TOTAL:</span>
                    <span>{invoiceData.total.toFixed(2)}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Terms and Conditions */}
            <Card>
              
              
            </Card>
          </div>
        </div>
      </div>
    </div>;
};
export default BillInvoice;