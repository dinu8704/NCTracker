import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Index from './pages/Index';
import Login from './pages/Login';
import SignUp from './pages/SignUp';
import UserProfile from './pages/UserProfile';
import Notifications from './pages/Notifications';
import Appointments from './pages/Appointments';
import Consultations from './pages/Consultations';
import Products from './pages/Products';
import Customers from './pages/Customers';
import AddProduct from './pages/AddProduct';
import AddCustomer from './pages/AddCustomer';
import Invoice from './pages/Invoice';
import PaymentTracking from './pages/PaymentTracking';
import GenerateBill from './pages/GenerateBill';
import InvoicePreview from './pages/InvoicePreview';
import DataTables from './pages/DataTables';
import Settings from './pages/Settings';
import Support from './pages/Support';
import NotFound from './pages/NotFound';
import ForgotPassword from './pages/ForgetPassword';
import BillInvoice from './pages/Billnvoice';
import { AuthProvider, useAuth } from './AuthProvider';
import { getMatchConditionAdmin, getMatchConditionUser } from "@/services/GetSetMethods";

function AppRoutes() {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  const toggleSidebar = () => setIsSidebarCollapsed(!isSidebarCollapsed);
  const toggleMobileSidebar = () => setIsMobileSidebarOpen(!isMobileSidebarOpen);
  
  const { userName } = useAuth();

  if (userName === "" || userName === null || userName.length === 0) {
    return (
      // <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      // </Router>
    );
  }

  return (
    // <Router>
      <div className="flex h-screen bg-gray-50">
        {/* Mobile Sidebar Overlay */}
        {isMobileSidebarOpen && (
          <div
            className="fixed inset-0 z-40 bg-black bg-opacity-50 lg:hidden"
            onClick={toggleMobileSidebar}
          />
        )}

        {/* Sidebar */}
        <div className={`
          fixed inset-y-0 left-0 z-50 lg:relative lg:flex
          ${isMobileSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
          transition-transform duration-300 ease-in-out
        `}>
          <Sidebar
            isCollapsed={isSidebarCollapsed}
            onToggleCollapse={toggleSidebar}
            isMobileOpen={isMobileSidebarOpen}
            onMobileToggle={toggleMobileSidebar}
          />
        </div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col min-w-0">
          <Header onMobileMenuToggle={toggleMobileSidebar} />
          <main className="flex-1 overflow-auto">
            <Routes>
              <Route path="/" element={<Navigate to="/dashboard" replace />}  />
              <Route path="/dashboard" element={<Index />} />
              <Route path="/profile" element={ getMatchConditionAdmin() ? <UserProfile /> : <Navigate to="/NotFound" replace />} />
              <Route path="/notifications" element={ getMatchConditionUser() ? <Notifications />  : <Navigate to="/NotFound" replace />} />
              <Route path="/appointments" element={ getMatchConditionAdmin() ? <Appointments />  : <Navigate to="/NotFound" replace />} />
              <Route path="/consultations" element={ getMatchConditionAdmin() ? <Consultations />  : <Navigate to="/NotFound" replace />} />
              <Route path="/products" element={ getMatchConditionUser() ? <Products />  : <Navigate to="/NotFound" replace />} />
              <Route path="/customers" element={ getMatchConditionUser() ? <Customers />  : <Navigate to="/NotFound" replace />} />
              <Route path="/add-product" element={ getMatchConditionUser() ? <AddProduct />  : <Navigate to="/NotFound" replace />} />
              <Route path="/add-customer" element={ getMatchConditionUser() ? <AddCustomer />  : <Navigate to="/NotFound" replace />} />
              <Route path="/invoice" element={ getMatchConditionUser() ? <Invoice />  : <Navigate to="/NotFound" replace />} />
              <Route path="/payment-tracking" element={ getMatchConditionUser() ? <PaymentTracking />  : <Navigate to="/NotFound" replace />} />
              <Route path="/generate-bill" element={ getMatchConditionUser() ? <GenerateBill />  : <Navigate to="/NotFound" replace />} />
              <Route path="/bill-invoice" element={ getMatchConditionUser() ? <BillInvoice />  : <Navigate to="/NotFound" replace />} />
              <Route path="/data-tables" element={ getMatchConditionUser() ? <DataTables />  : <Navigate to="/NotFound" replace />} />
              <Route path="/settings" element={ getMatchConditionAdmin() ? <Settings />  : <Navigate to="/NotFound" replace />} />
              <Route path="/support" element={ getMatchConditionUser() ? <Support />  : <Navigate to="/NotFound" replace />} />
              <Route path="/invoice-preview" element={ getMatchConditionUser() ? <InvoicePreview />  : <Navigate to="/NotFound" replace />} />
              <Route path="/NotFound" element={<NotFound />} />
              <Route path="*" element={<Navigate to="/dashboard" replace />} />
            </Routes>
          </main>
        </div>
      </div>
    // </Router>
  );
}

export default function App() {
  return (
    <Router>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </Router>
  );
}