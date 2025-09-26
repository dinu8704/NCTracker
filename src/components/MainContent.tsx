
import React from 'react';
import { Users, CreditCard, Package, TrendingUp, Plus, Clock, UserPlus, ShoppingCart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { getCurrentFullName } from '@/services/GetSetMethods';

const MainContent: React.FC = () => {
  const navigate = useNavigate();

  const dashboardStats = [
    {
      icon: Users,
      title: 'Total Customers',
      value: '1,234',
      subtitle: '+12% from last month',
      gradient: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      icon: CreditCard,
      title: 'Pending Payments',
      value: '$45,230',
      subtitle: '23 invoices pending',
      gradient: 'from-orange-500 to-orange-600',
      bgColor: 'bg-orange-100'
    },
    {
      icon: Package,
      title: 'Total Products',
      value: '856',
      subtitle: '45 low stock items',
      gradient: 'from-green-500 to-green-600',
      bgColor: 'bg-green-100'
    },
    {
      icon: TrendingUp,
      title: 'Monthly Revenue',
      value: '$89,540',
      subtitle: '+8.2% growth',
      gradient: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-100'
    }
  ];

  const recentActivities = [
    {
      id: 1,
      title: 'New customer registered',
      subtitle: 'Green Valley Farm added to system',
      time: '2 hours ago',
      icon: UserPlus,
      color: 'bg-blue-100 text-blue-600'
    },
    {
      id: 2,
      title: 'Product stock updated',
      subtitle: 'Organic Fertilizer - 50 units added',
      time: '4 hours ago',
      icon: Package,
      color: 'bg-green-100 text-green-600'
    },
    {
      id: 3,
      title: 'New order received',
      subtitle: 'Order #12345 from Metro Agri Center',
      time: '6 hours ago',
      icon: ShoppingCart,
      color: 'bg-orange-100 text-orange-600'
    },
    {
      id: 4,
      title: 'Payment confirmed',
      subtitle: '$2,450 payment received from City Farm',
      time: '1 day ago',
      icon: CreditCard,
      color: 'bg-purple-100 text-purple-600'
    }
  ];

  const overDueCustomers = [
    {
      id: 1,
      title: 'Ramesh Kumar',
      subtitle: '50% of payment overdue',
      time: '30 days ago',
      icon: UserPlus,
      color: 'bg-blue-100 text-blue-600'
    },
    {
      id: 2,
      title: 'Ganesh Rathod',
      subtitle: 'Full payment overdue',
      time: '2 days ago',
      icon: Package,
      color: 'bg-green-100 text-green-600'
    },
    {
      id: 3,
      title: 'Suresh Patil',
      subtitle: 'Oldest payment overdue',
      time: '1 day ago',
      icon: ShoppingCart,
      color: 'bg-orange-100 text-orange-600'
    },
    {
      id: 4,
      title: 'Mahesh Desai',
      subtitle: 'Remainder payment overdue',
      time: 'Today ago',
      icon: CreditCard,
      color: 'bg-purple-100 text-purple-600'
    }
  ];

  const handleStatClick = (title: string) => {
    console.log(`Clicked on ${title}`);
    if (title === 'Total Customers') {
      navigate('/customers');
    } else if (title === 'Pending Payments') {
      navigate('/payment-tracking');
    } else if (title === 'Total Products') {
      navigate('/products');
    }
  };

  const handleCreateNew = () => {
    navigate('/add-product');
  };

  return (
    <div className="flex-1 bg-gradient-to-br from-blue-50 to-indigo-100 p-2 sm:p-6 lg:p-6">
      <div className="max-w-8xl mx-auto">
        {/* Welcome Message */}
        <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6 mb-6">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center">
              <Users className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-800">Welcome back, {getCurrentFullName()}!</h2>
              <p className="text-gray-600">Your agriculture management system is ready</p>
            </div>
          </div>
        </div>

        {/* Dashboard Stats - 4 Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          {dashboardStats.map((stat, index) => (
            <div
              key={index}
              onClick={() => handleStatClick(stat.title)}
              className="group cursor-pointer bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-6 border border-gray-100 hover:border-blue-200 transform hover:-translate-y-1"
            >
              <div className="flex items-center justify-between mb-6">
                <div className={`w-12 h-12 ${stat.bgColor} rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-200`}>
                  <stat.icon className="w-6 h-6 text-gray-600" />
                </div>
                <div className={`w-8 h-8 bg-gradient-to-r ${stat.gradient} rounded-full flex items-center justify-center opacity-20 group-hover:opacity-100 transition-opacity duration-200`}>
                  <TrendingUp className="w-4 h-4 text-white" />
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 mb-1 group-hover:text-blue-600 transition-colors">
                  {stat.title}
                </h3>
                <p className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</p>
                <p className="text-xs text-gray-500">{stat.subtitle}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Recent Activity Section */}
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-6'>
          <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-gray-800 flex items-center">
                <Clock className="w-5 h-5 mr-2 text-blue-600" />
                Recent Activity
              </h3>
            </div>

            <div className="space-y-4">
              {recentActivities.map((activity) => (
                <div
                  key={activity.id}
                  className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-xl cursor-pointer transition-all duration-200 border border-transparent hover:border-blue-100 group"
                  onClick={() => navigate('/data-tables')}
                >
                  <div className="flex items-center space-x-4">
                    <div className={`w-12 h-12 ${activity.color} rounded-lg flex items-center justify-center group-hover:scale-105 transition-transform duration-200`}>
                      <activity.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-800 group-hover:text-blue-600 transition-colors">
                        {activity.title}
                      </h4>
                      <p className="text-sm text-gray-500">{activity.subtitle}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-400">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-gray-800 flex items-center">
                <Clock className="w-5 h-5 mr-2 text-blue-600" />
                Over Due Payments
              </h3>
              <button onClick={handleCreateNew} className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-lime-700 text-white px-6 py-2 rounded-lg transition-all duration-200 text-sm font-medium shadow-md hover:shadow-lg transform hover:-translate-y-0.5"> 
                View All 
              </button>
            </div>

            <div className="space-y-4">
              {overDueCustomers.map((activity) => (
                <div
                  key={activity.id}
                  className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-xl cursor-pointer transition-all duration-200 border border-transparent hover:border-blue-100 group"
                  onClick={() => navigate('/data-tables')}>
                  <div className="flex items-center space-x-4">
                    <div className={`w-12 h-12 ${activity.color} rounded-lg flex items-center justify-center group-hover:scale-105 transition-transform duration-200`}>
                      <activity.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-800 group-hover:text-blue-600 transition-colors">
                        {activity.title}
                      </h4>
                      <p className="text-sm text-gray-500">{activity.subtitle}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-400">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>

            {recentActivities.length === 0 && (
              <div className="text-center py-12 text-gray-500">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Clock className="w-8 h-8 text-gray-400" />
                </div>
                <p className="text-lg font-medium text-gray-600 mb-2">No recent activity yet</p>
                <p className="text-sm">Start by adding your first customer or product!</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MainContent;
