
import React from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { Download, ArrowLeft } from 'lucide-react';

const InvoicePreview: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  
  // Parse the form data from URL parameters
  const formData = {
    companyName: searchParams.get('companyName') || 'AGRO LAB',
    businessName: searchParams.get('businessName') || 'Business Name',
    streetAddress1: searchParams.get('streetAddress1') || '458 Marriott Drive Tampa, FL 35874',
    phone: searchParams.get('phone') || '+1 888 436 5833',
    email: searchParams.get('email') || 'agrolab@email.com',
    website: searchParams.get('website') || 'www.agrolab.com',
    invoiceNumber: searchParams.get('invoiceNumber') || '0000',
    dateOfIssue: searchParams.get('dateOfIssue') || new Date().toISOString().split('T')[0],
    dueDate: searchParams.get('dueDate') || '',
    customerName: searchParams.get('customerName') || 'CUSTOMER NAME',
    customerStreetAddress1: searchParams.get('customerStreetAddress1') || 'Street Address Line 01',
    subtotal: parseFloat(searchParams.get('subtotal') || '0'),
    tax: parseFloat(searchParams.get('tax') || '0'),
    total: parseFloat(searchParams.get('total') || '0'),
  };

  // Parse items from URL parameters
  const itemsParam = searchParams.get('items');
  const items = itemsParam ? JSON.parse(decodeURIComponent(itemsParam)) : [
    { service: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit', qty: '02', rate: '$ 425', amount: '$ 24,425.00' },
    { service: 'Donec tempor in diam et dignissim', qty: '08', rate: '$ 5667', amount: '$ 689.90' },
    { service: 'Interdum molestias fames ac ante ipsum primis in', qty: '28', rate: '$ 3356', amount: '$ 55,654.00' },
    { service: 'Pellents quis sit amet sapilla nibh, bibendum matestud', qty: '44', rate: '$ 4488', amount: '$ 99,000.00' },
    { service: 'Donec tempor in diam et dignissim', qty: '04', rate: '$ 2349', amount: '$ 12,321.00' },
    { service: 'Interdum molestias fames ac ante ipsum primis in', qty: '24', rate: '$ 3356', amount: '$ 24,245.00' }
  ];

  const handleDownloadPDF = () => {
    const printContents = document.getElementById('invoice-content')?.innerHTML;
    if (printContents) {
      const printWindow = window.open('', '', 'height=800,width=1200');
      if (printWindow) {
        printWindow.document.write(`
          <!DOCTYPE html>
          <html>
            <head>
              <title>Invoice ${formData.invoiceNumber}</title>
              <meta charset="UTF-8">
              <style>
                @media print {
                  body { margin: 0; padding: 0; }
                  .no-print { display: none !important; }
                }
                body { 
                  font-family: Arial, sans-serif; 
                  margin: 0; 
                  padding: 20px; 
                  background: white;
                  color: #333;
                }
                .invoice-container {
                  max-width: 800px;
                  margin: 0 auto;
                  background: white;
                  border-radius: 15px;
                  overflow: hidden;
                  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
                }
                .header {
                  background: linear-gradient(135deg, #7CB342, #8BC34A);
                  color: white;
                  padding: 30px;
                  position: relative;
                  overflow: hidden;
                }
                .header::before {
                  content: '';
                  position: absolute;
                  top: -50%;
                  right: -20%;
                  width: 200%;
                  height: 200%;
                  background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path d="M0,50 Q25,0 50,50 T100,50 L100,100 L0,100 Z" fill="rgba(255,255,255,0.1)"/></svg>');
                  background-size: 200px 100px;
                }
                .company-logo {
                  width: 120px;
                  height: 120px;
                  background: rgba(255, 255, 255, 0.2);
                  border-radius: 50%;
                  display: flex;
                  align-items: center;
                  justify-content: center;
                  margin-bottom: 20px;
                  border: 3px solid rgba(255, 255, 255, 0.3);
                  position: relative;
                  z-index: 1;
                }
                .company-logo-text {
                  font-size: 14px;
                  font-weight: bold;
                  text-align: center;
                  line-height: 1.2;
                }
                .company-info {
                  position: relative;
                  z-index: 1;
                }
                .company-name {
                  font-size: 28px;
                  font-weight: bold;
                  margin-bottom: 5px;
                }
                .company-tagline {
                  font-size: 12px;
                  opacity: 0.9;
                  margin-bottom: 20px;
                }
                .invoice-info {
                  text-align: right;
                  position: absolute;
                  top: 30px;
                  right: 30px;
                  z-index: 1;
                }
                .content {
                  padding: 30px;
                }
                .bill-to {
                  margin-bottom: 30px;
                }
                .bill-to h3 {
                  font-size: 14px;
                  font-weight: bold;
                  color: #333;
                  margin-bottom: 10px;
                  letter-spacing: 1px;
                }
                .bill-to-content {
                  color: #666;
                  font-size: 13px;
                  line-height: 1.6;
                }
                .items-table {
                  width: 100%;
                  border-collapse: collapse;
                  margin: 20px 0;
                  border-radius: 10px;
                  overflow: hidden;
                  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
                }
                .items-table thead {
                  background: linear-gradient(135deg, #7CB342, #8BC34A);
                  color: white;
                }
                .items-table th {
                  padding: 15px;
                  text-align: left;
                  font-weight: 600;
                  font-size: 12px;
                  letter-spacing: 0.5px;
                }
                .items-table th:first-child {
                  border-top-left-radius: 10px;
                }
                .items-table th:last-child {
                  border-top-right-radius: 10px;
                  text-align: right;
                }
                .items-table th:nth-child(3),
                .items-table th:nth-child(4) {
                  text-align: center;
                }
                .items-table tbody tr {
                  border-bottom: 1px solid #f0f0f0;
                }
                .items-table tbody tr:nth-child(even) {
                  background-color: #f8f9fa;
                }
                .items-table tbody tr:nth-child(odd) {
                  background-color: #fff;
                }
                .items-table td {
                  padding: 15px;
                  font-size: 12px;
                  color: #333;
                }
                .item-number {
                  width: 35px;
                  height: 35px;
                  background: linear-gradient(135deg, #7CB342, #8BC34A);
                  color: white;
                  border-radius: 50%;
                  display: flex;
                  align-items: center;
                  justify-content: center;
                  font-weight: bold;
                  font-size: 11px;
                }
                .qty-cell, .rate-cell {
                  text-align: center;
                }
                .amount-cell {
                  text-align: right;
                  font-weight: 600;
                }
                .totals-section {
                  margin-top: 30px;
                  display: flex;
                  justify-content: flex-end;
                }
                .totals-box {
                  background: #f8f9fa;
                  padding: 20px;
                  border-radius: 10px;
                  min-width: 300px;
                  border-left: 4px solid #7CB342;
                }
                .total-row {
                  display: flex;
                  justify-content: space-between;
                  margin-bottom: 8px;
                  font-size: 13px;
                }
                .total-row.subtotal {
                  font-weight: 600;
                  color: #333;
                }
                .total-row.tax {
                  color: #666;
                  font-size: 12px;
                }
                .total-row.grand-total {
                  border-top: 2px solid #7CB342;
                  padding-top: 12px;
                  margin-top: 12px;
                  font-size: 16px;
                  font-weight: bold;
                  color: #333;
                }
                .payment-section {
                  margin: 30px 0;
                  display: flex;
                  justify-content: space-between;
                  align-items: flex-start;
                }
                .payment-details h3 {
                  font-size: 16px;
                  font-weight: bold;
                  margin-bottom: 15px;
                  color: #333;
                }
                .payment-fields {
                  color: #666;
                  font-size: 12px;
                  line-height: 2;
                }
                .signature-section {
                  text-align: right;
                }
                .signature-name {
                  font-size: 18px;
                  font-weight: bold;
                  color: #333;
                  margin-bottom: 5px;
                }
                .signature-title {
                  font-size: 12px;
                  color: #666;
                }
                .footer {
                  background: linear-gradient(135deg, #7CB342, #8BC34A);
                  color: white;
                  text-align: center;
                  padding: 20px;
                  font-size: 12px;
                  margin-top: 20px;
                  border-radius: 0 0 15px 15px;
                }
              </style>
            </head>
            <body onload="window.print(); window.close();">
              <div class="invoice-container">
                ${printContents}
              </div>
            </body>
          </html>
        `);
        printWindow.document.close();
      }
    }
  };

  const handleBack = () => {
    navigate('/bill-invoice');
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header Actions */}
        <div className="flex justify-between items-center mb-6 no-print">
          <Button onClick={handleBack} variant="outline">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Form
          </Button>
          <Button onClick={handleDownloadPDF} className="bg-green-600 hover:bg-green-700">
            <Download className="w-4 h-4 mr-2" />
            Download PDF
          </Button>
        </div>

        {/* Invoice Content */}
        <div id="invoice-content" className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Header with Company Logo and Curved Design */}
          <div className="bg-gradient-to-r from-green-500 to-green-600 text-white p-8 relative overflow-hidden">
            {/* Curved background element */}
            <div className="absolute top-0 right-0 w-full h-full">
              <svg className="absolute top-0 right-0 h-full w-full" viewBox="0 0 400 300" preserveAspectRatio="none">
                <path d="M0,0 Q200,100 400,0 L400,300 L0,300 Z" fill="rgba(255,255,255,0.1)" />
              </svg>
            </div>
            
            <div className="relative z-10 flex items-center justify-between">
              <div className="flex items-center space-x-6">
                <div className="w-28 h-28 bg-white/20 rounded-full flex items-center justify-center border-2 border-white/30">
                  <div className="text-center">
                    <div className="text-lg font-bold">{formData.companyName}</div>
                    <div className="text-xs opacity-90">100% No. 1 QUALITY</div>
                  </div>
                </div>
                <div>
                  <h1 className="text-3xl font-bold mb-1">{formData.companyName}</h1>
                  <p className="text-green-100 text-sm">100% No. 1 QUALITY</p>
                </div>
              </div>
              <div className="text-right text-sm">
                <p className="mb-1">Date: {formData.dateOfIssue}</p>
                <p>Invoice #: {formData.invoiceNumber}</p>
              </div>
            </div>
          </div>

          <div className="p-8">
            {/* Bill To Section */}
            <div className="mb-8">
              <h3 className="font-bold text-sm text-gray-800 mb-3 tracking-wide">BILL TO</h3>
              <div className="text-gray-600 text-sm leading-relaxed">
                <p className="font-medium">{formData.customerName}</p>
                <p>{formData.customerStreetAddress1}</p>
                <p>{formData.phone}</p>
                <p>{formData.email}</p>
                <p>{formData.website}</p>
              </div>
            </div>

            {/* Invoice Items Table */}
            <div className="mb-8">
              <table className="w-full border-collapse rounded-xl overflow-hidden shadow-sm">
                <thead>
                  <tr className="bg-gradient-to-r from-green-500 to-green-600 text-white">
                    <th className="text-left p-4 font-semibold text-xs tracking-wide">Item No.</th>
                    <th className="text-left p-4 font-semibold text-xs tracking-wide">Description</th>
                    <th className="text-center p-4 font-semibold text-xs tracking-wide">QTY</th>
                    <th className="text-center p-4 font-semibold text-xs tracking-wide">Unit Price</th>
                    <th className="text-right p-4 font-semibold text-xs tracking-wide">Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((item, index) => (
                    <tr key={index} className={index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                      <td className="p-4">
                        <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-full flex items-center justify-center text-xs font-bold">
                          {(index + 1).toString().padStart(2, '0')}
                        </div>
                      </td>
                      <td className="p-4 text-gray-700 text-sm">{item.service}</td>
                      <td className="p-4 text-center text-gray-700 text-sm">{item.qty}</td>
                      <td className="p-4 text-center text-gray-700 text-sm">{item.rate}</td>
                      <td className="p-4 text-right font-semibold text-gray-800 text-sm">{item.amount}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Totals Section */}
            <div className="flex justify-end mb-8">
              <div className="bg-gray-50 p-6 rounded-xl border-l-4 border-green-500 min-w-80">
                <div className="space-y-3">
                  <div className="flex justify-between text-sm font-semibold">
                    <span>Total</span>
                    <span>${formData.subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-xs text-gray-600">
                    <span>Service Tax 7%</span>
                    <span></span>
                  </div>
                  <div className="flex justify-between text-xs text-gray-600">
                    <span>VAT 18%</span>
                    <span></span>
                  </div>
                  <div className="border-t border-green-500 pt-3 flex justify-between font-bold text-lg">
                    <span>Grand Total</span>
                    <span>${formData.total.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Payment Details Section */}
            <div className="flex justify-between items-start mb-8">
              <div>
                <h3 className="font-bold text-gray-800 mb-4 text-lg">Payment Details</h3>
                <div className="text-sm text-gray-600 space-y-2">
                  <p>Make all checks payable to: ____________</p>
                  <p>Company Name: ____________</p>
                  <p>Bank Name: ____________</p>
                  <p>Account Number: ____________</p>
                </div>
              </div>
              <div className="text-right">
                <div className="mt-8">
                  <p className="font-bold text-xl text-gray-800">Shelomyth,</p>
                  <p className="text-gray-600 text-sm">CEO - Operations</p>
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="bg-gradient-to-r from-green-500 to-green-600 text-white p-5 text-center text-sm">
            <p>{formData.streetAddress1} • CALL: {formData.phone} • {formData.email} • {formData.website}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InvoicePreview;
