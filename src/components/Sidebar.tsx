import React, { useState, useEffect } from 'react';
import {
  Home,
  Bot,
  Calendar,
  FileText,
  HelpCircle,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Stethoscope,
  Heart,
  Settings,
  Plus,
  X,
  Package,
  Users,
  Receipt,
  CreditCard,
  UserPlus,
  PackagePlus,
  Database,
  FileSpreadsheet,
  Sprout
} from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { getMatchConditionUser, getMatchConditionAdmin } from "@/services/GetSetMethods";

interface SidebarProps {
  isCollapsed: boolean;
  onToggleCollapse: () => void;
  isMobileOpen?: boolean;
  onMobileToggle?: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({
  isCollapsed,
  onToggleCollapse,
  isMobileOpen = false,
  onMobileToggle
}) => {
  const navigate = useNavigate();
  const location = useLocation();
  const currentPath = location.pathname;

  // Keep appointments expanded if we're on any appointment-related page
  const [isAppointmentsExpanded, setIsAppointmentsExpanded] = useState(
    currentPath === '/appointments' || currentPath === '/consultations'
  );

  const [isManagementExpanded, setIsManagementExpanded] = useState(
    currentPath === '/products' || currentPath === '/customers' || currentPath === '/add-product' || currentPath === '/add-customer'
  );

  const [isFinanceExpanded, setIsFinanceExpanded] = useState(
    currentPath === '/invoice' || currentPath === '/payment-tracking'
  );

  const [isBillExpanded, setIsBillExpanded] = useState(
    currentPath === '/generate-bill' || currentPath === '/bill-invoice'
  );

  // Update expanded states when route changes
  useEffect(() => {
    if (currentPath === '/appointments' || currentPath === '/consultations') {
      setIsAppointmentsExpanded(true);
    }
    if (currentPath === '/products' || currentPath === '/customers' || currentPath === '/add-product' || currentPath === '/add-customer') {
      setIsManagementExpanded(true);
    }
    if (currentPath === '/invoice' || currentPath === '/payment-tracking') {
      setIsFinanceExpanded(true);
    }
    if (currentPath === '/generate-bill' || currentPath === '/bill-invoice') {
      setIsBillExpanded(true);
    }
  }, [currentPath]);

  //if user is admin then show all the items
  const isRoleBaseWrite = getMatchConditionAdmin(); 
  const isRoleBaseRead = getMatchConditionUser(); 

  const navigationItems = [
    {
      icon: Home,
      label: 'Dashboard',
      href: '/dashboard',
      onClick: () => navigate('/dashboard'),
      isRoleBased: isRoleBaseRead,
      isActive: currentPath === '/dashboard'
    },
    {
      icon: Calendar,
      label: 'Appointments',
      href: '#',
      hasDropdown: true,
      isExpanded: isAppointmentsExpanded,
      onToggle: () => setIsAppointmentsExpanded(!isAppointmentsExpanded),
      isRoleBased: isRoleBaseWrite,
      isActive: currentPath === '/appointments' || currentPath === '/consultations',
      subItems: [
        {
          label: 'Upcoming',
          href: '/appointments',
          onClick: () => navigate('/appointments'),
          isRoleBased: isRoleBaseWrite,
          isActive: currentPath === '/appointments'
        },
        {
          label: 'Past Consultations',
          href: '/consultations',
          onClick: () => navigate('/consultations'),
          isRoleBased: isRoleBaseWrite,
          isActive: currentPath === '/consultations'
        }
      ]
    },
    {
      icon: Package,
      label: 'Management',
      href: '#',
      hasDropdown: true,
      isExpanded: isManagementExpanded,
      onToggle: () => setIsManagementExpanded(!isManagementExpanded),
      isRoleBased: isRoleBaseRead,
      isActive: currentPath === '/products' || currentPath === '/customers' || currentPath === '/add-product' || currentPath === '/add-customer',
      subItems: [
        {
          label: 'Products',
          href: '/products',
          onClick: () => navigate('/products'),
          isRoleBased: isRoleBaseRead,
          isActive: currentPath === '/products'
        },
        {
          label: 'Customers',
          href: '/customers',
          onClick: () => navigate('/customers'),
          isRoleBased: isRoleBaseRead,
          isActive: currentPath === '/customers'
        },
        {
          label: 'Add Product',
          href: '/add-product',
          onClick: () => navigate('/add-product'),
          isRoleBased: isRoleBaseWrite,
          isActive: currentPath === '/add-product'
        },
        {
          label: 'Add Customer',
          href: '/add-customer',
          onClick: () => navigate('/add-customer'),
          isRoleBased: isRoleBaseWrite,
          isActive: currentPath === '/add-customer'
        }
      ]
    },
    {
      icon: CreditCard,
      label: 'Finance',
      href: '#',
      hasDropdown: true,
      isExpanded: isFinanceExpanded,
      onToggle: () => setIsFinanceExpanded(!isFinanceExpanded),
      isRoleBased: isRoleBaseWrite,
      isActive: currentPath === '/invoice' || currentPath === '/payment-tracking',
      subItems: [
        {
          label: 'Invoice',
          href: '/invoice',
          onClick: () => navigate('/invoice'),
          isRoleBased: isRoleBaseWrite,
          isActive: currentPath === '/invoice'
        },
        {
          label: 'Payment Tracking',
          href: '/payment-tracking',
          onClick: () => navigate('/payment-tracking'),
          isRoleBased: isRoleBaseWrite,
          isActive: currentPath === '/payment-tracking'
        }
      ]
    },
    {
      icon: FileSpreadsheet,
      label: 'Bill Generation',
      href: '#',
      hasDropdown: true,
      isExpanded: isBillExpanded,
      onToggle: () => setIsBillExpanded(!isBillExpanded),
      isRoleBased: isRoleBaseRead,
      isActive: currentPath === '/generate-bill' || currentPath === '/bill-invoice',
      subItems: [
        {
          label: 'Generate Bill',
          href: '/generate-bill',
          onClick: () => navigate('/generate-bill'),
          isRoleBased: isRoleBaseRead,
          isActive: currentPath === '/generate-bill'
        },
        {
          label: 'Bill Invoice',
          href: '/bill-invoice',
          onClick: () => navigate('/bill-invoice'),
          isRoleBased: isRoleBaseWrite,
          isActive: currentPath === '/bill-invoice'
        }
      ]
    },
    {
      icon: Database,
      label: 'Data Tables',
      href: '/data-tables',
      onClick: () => navigate('/data-tables'),
      isRoleBased: isRoleBaseRead,
      isActive: currentPath === '/data-tables'
    },
    {
      icon: Settings,
      label: 'Settings',
      href: '/settings',
      onClick: () => navigate('/settings'),
      isRoleBased: isRoleBaseWrite,
      isActive: currentPath === '/settings'
    },
    {
      icon: HelpCircle,
      label: 'Support Center',
      href: '/support',
      onClick: () => navigate('/support'),
      isRoleBased: isRoleBaseRead,
      isActive: currentPath === '/support'
    }
  ];

  const handleNavClick = (onClick: () => void) => {
    onClick();
    // Close mobile sidebar after navigation
    if (onMobileToggle && window.innerWidth < 1024) {
      onMobileToggle();
    }
  };

  const getButtonClasses = (isActive: boolean) => {
    return `w-full flex items-center justify-between px-3 py-3 rounded-lg transition-all duration-200 group ${isActive
        ? 'bg-blue-100 text-blue-700 font-bold shadow-sm'
        : 'text-gray-700 hover:bg-blue-50 hover:text-blue-600'
      }`;
  };

  const getSubButtonClasses = (isActive: boolean) => {
    return `block w-full text-left px-3 py-2 text-sm rounded-lg transition-colors ${isActive
        ? 'bg-blue-50 text-blue-700 font-bold'
        : 'text-gray-600 hover:bg-blue-50 hover:text-blue-600'
      }`;
  };

  return (
    <div className={`bg-white border-r border-gray-200 h-full flex flex-col shadow-lg ${isCollapsed ? 'w-16' : 'w-64'
      }`}>

      {/* Mobile Close Button */}
      <div className="lg:hidden absolute top-4 right-4 z-50">
        <button
          onClick={onMobileToggle}
          className="p-1 rounded-lg hover:bg-gray-100 transition-colors"
        >
          <X className="w-5 h-5 text-gray-600" />
        </button>
      </div>

      {/* Logo and Toggle */}
      <div className="flex items-center justify-between p-4 mb-2 border-b border-gray-200 bg-gradient-to-r from-blue-600 to-indigo-600 flex-shrink-0">
        {!isCollapsed && (
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
              <Sprout className="text-green-600 w-5 h-5" />
            </div>
            <span className="text-white font-bold text-lg">KisanPanel</span>
          </div>
        )}
        <button
          onClick={onToggleCollapse}
          className="p-1 rounded-lg hover:bg-white/10 transition-colors hidden lg:block"
        >
          {isCollapsed ? (
            <ChevronRight className="w-5 h-5 text-white" />
          ) : (
            <ChevronLeft className="w-5 h-5 text-white" />
          )}
        </button>
      </div>

      {/* Navigation - Scrollable */}
      <nav className="px-4 space-y-1 flex-1 overflow-y-auto">
        {navigationItems.map((item, index) => (
          // Render only if the item is role-based or if the user is an admin
          item.isRoleBased && (
          <div key={index}>
            <button
              className={getButtonClasses(item.isActive)}
              onClick={item.onToggle || (() => handleNavClick(item.onClick))}
            >
              <div className="flex items-center space-x-3">
                <item.icon className={`w-5 h-5 flex-shrink-0 ${item.isActive ? 'text-blue-700' : 'text-gray-600 group-hover:text-blue-600'
                  }`} />
                {!isCollapsed && <span className="font-medium">{item.label}</span>}
              </div>
              {!isCollapsed && item.hasDropdown && (
                <div className={item.isActive ? 'text-blue-600' : 'text-gray-400'}>
                  {item.isExpanded ? (
                    <ChevronUp className="w-4 h-4" />
                  ) : (
                    <ChevronDown className="w-4 h-4" />
                  )}
                </div>
              )}
            </button>

            {/* Dropdown content */}
            {!isCollapsed && item.hasDropdown && item.isExpanded && item.subItems &&(
              <div className="ml-8 mt-1 space-y-1">
                {item.subItems.map((subItem, subIndex) => (
                  subItem.isRoleBased && (<button
                    key={subIndex}
                    onClick={() => handleNavClick(subItem.onClick)}
                    className={getSubButtonClasses(subItem.isActive)}
                  >
                    {subItem.label}
                  </button>
                )))}
              </div>
            )}
          </div>)
        ))}
      </nav>
    </div>
  );
};

export default Sidebar;
