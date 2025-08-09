import React from 'react';
import Layout from '../../components/layout/Layout';
import { useAuth } from '../../contexts/AuthContext';
import { 
  Users, 
  TrendingUp, 
  DollarSign, 
  Target,
  UserPlus,
  FileText,
  Calendar,
  Award
} from 'lucide-react';

const PartnerDashboard: React.FC = () => {
  const { user } = useAuth();

  const stats = [
    { label: 'Total Leads', value: '156', icon: Users, color: 'bg-blue-500', change: '+12%' },
    { label: 'Conversions', value: '43', icon: Target, color: 'bg-green-500', change: '+8%' },
    { label: 'Commission Earned', value: '₹1,25,000', icon: DollarSign, color: 'bg-purple-500', change: '+15%' },
    { label: 'This Month', value: '₹18,500', icon: TrendingUp, color: 'bg-orange-500', change: '+22%' }
  ];

  const recentLeads = [
    { id: 1, name: 'Raj Kumar', phone: '+91-9876543210', product: 'Health Insurance', status: 'Hot', date: '2024-01-20' },
    { id: 2, name: 'Priya Sharma', phone: '+91-9876543211', product: 'Term Life', status: 'Warm', date: '2024-01-19' },
    { id: 3, name: 'Amit Singh', phone: '+91-9876543212', product: 'Motor Insurance', status: 'Cold', date: '2024-01-18' }
  ];

  const topProducts = [
    { name: 'Health Insurance', sales: 28, commission: '₹45,000' },
    { name: 'Term Life Insurance', sales: 15, commission: '₹32,000' },
    { name: 'Motor Insurance', sales: 12, commission: '₹18,000' }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Hot': return 'bg-red-100 text-red-800';
      case 'Warm': return 'bg-yellow-100 text-yellow-800';
      case 'Cold': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <Layout>
      <div className="space-y-6">
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-green-600 to-teal-600 rounded-2xl p-8 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2">Welcome, Partner {user?.name}!</h1>
              <p className="text-green-100 text-lg">Track your performance and manage leads</p>
            </div>
            <div className="hidden md:block">
              <div className="bg-white/20 rounded-full p-4">
                <Award className="h-16 w-16 text-white" />
              </div>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <div className={`${stat.color} p-3 rounded-full`}>
                  <stat.icon className="h-6 w-6 text-white" />
                </div>
                <span className="text-green-600 text-sm font-medium">{stat.change}</span>
              </div>
              <p className="text-gray-500 text-sm font-medium">{stat.label}</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Leads */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Recent Leads</h2>
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center text-sm">
                <UserPlus className="h-4 w-4 mr-2" />
                Add Lead
              </button>
            </div>
            
            <div className="space-y-4">
              {recentLeads.map((lead) => (
                <div key={lead.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-gray-900">{lead.name}</h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(lead.status)}`}>
                      {lead.status}
                    </span>
                  </div>
                  <p className="text-gray-600 text-sm mb-1">{lead.phone}</p>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Product: <strong>{lead.product}</strong></span>
                    <span className="text-gray-500">{lead.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Top Products */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Top Performing Products</h2>
              <button className="text-blue-600 hover:text-blue-700 font-medium text-sm">
                View Reports
              </button>
            </div>
            
            <div className="space-y-4">
              {topProducts.map((product, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <h3 className="font-semibold text-gray-900">{product.name}</h3>
                    <p className="text-gray-600 text-sm">{product.sales} sales this month</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-green-600">{product.commission}</p>
                    <p className="text-gray-500 text-sm">Commission</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <button className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-blue-50 hover:border-blue-300 transition-all">
              <UserPlus className="h-6 w-6 text-blue-600 mr-3" />
              <span className="font-medium text-gray-900">Add New Lead</span>
            </button>
            <button className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-green-50 hover:border-green-300 transition-all">
              <FileText className="h-6 w-6 text-green-600 mr-3" />
              <span className="font-medium text-gray-900">Generate Quote</span>
            </button>
            <button className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-purple-50 hover:border-purple-300 transition-all">
              <Calendar className="h-6 w-6 text-purple-600 mr-3" />
              <span className="font-medium text-gray-900">Schedule Follow-up</span>
            </button>
            <button className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-orange-50 hover:border-orange-300 transition-all">
              <TrendingUp className="h-6 w-6 text-orange-600 mr-3" />
              <span className="font-medium text-gray-900">View Analytics</span>
            </button>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default PartnerDashboard;