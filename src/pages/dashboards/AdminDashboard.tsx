import React from 'react';
import Layout from '../../components/layout/Layout';
import { useAuth } from '../../contexts/AuthContext';
import { 
  Users, 
  Shield, 
  TrendingUp, 
  DollarSign,
  FileText,
  CreditCard,
  AlertTriangle,
  CheckCircle
} from 'lucide-react';

const AdminDashboard: React.FC = () => {
  const { user } = useAuth();

  const stats = [
    { label: 'Total Users', value: '2,547', icon: Users, color: 'bg-blue-500', change: '+12%' },
    { label: 'Active Policies', value: '1,823', icon: Shield, color: 'bg-green-500', change: '+8%' },
    { label: 'Monthly Revenue', value: '₹15.2L', icon: DollarSign, color: 'bg-purple-500', change: '+15%' },
    { label: 'Pending Claims', value: '23', icon: CreditCard, color: 'bg-orange-500', change: '-5%' }
  ];

  const recentActivities = [
    { id: 1, type: 'user', message: 'New user registration: John Doe', time: '5 minutes ago' },
    { id: 2, type: 'policy', message: 'Policy renewal: Health Insurance Premium', time: '10 minutes ago' },
    { id: 3, type: 'claim', message: 'Claim approved: Motor Insurance - ₹45,000', time: '15 minutes ago' },
    { id: 4, type: 'partner', message: 'New partner onboarded: ABC Insurance Agency', time: '1 hour ago' }
  ];

  const claimsOverview = [
    { status: 'Pending Review', count: 15, color: 'bg-yellow-100 text-yellow-800' },
    { status: 'Under Investigation', count: 8, color: 'bg-blue-100 text-blue-800' },
    { status: 'Approved', count: 125, color: 'bg-green-100 text-green-800' },
    { status: 'Rejected', count: 12, color: 'bg-red-100 text-red-800' }
  ];

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'user': return <Users className="h-4 w-4" />;
      case 'policy': return <Shield className="h-4 w-4" />;
      case 'claim': return <CreditCard className="h-4 w-4" />;
      case 'partner': return <TrendingUp className="h-4 w-4" />;
      default: return <FileText className="h-4 w-4" />;
    }
  };

  return (
    <Layout>
      <div className="space-y-6">
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-2xl p-8 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2">Admin Dashboard</h1>
              <p className="text-purple-100 text-lg">Welcome back, {user?.name}</p>
              <p className="text-purple-200 text-sm mt-1">Manage your insurance platform efficiently</p>
            </div>
            <div className="hidden md:block">
              <div className="bg-white/20 rounded-full p-4">
                <Shield className="h-16 w-16 text-white" />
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
                <span className={`text-sm font-medium ${
                  stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'
                }`}>
                  {stat.change}
                </span>
              </div>
              <p className="text-gray-500 text-sm font-medium">{stat.label}</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Activities */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Recent Activities</h2>
              <button className="text-blue-600 hover:text-blue-700 font-medium text-sm">
                View All
              </button>
            </div>
            
            <div className="space-y-4">
              {recentActivities.map((activity) => (
                <div key={activity.id} className="flex items-start space-x-3 p-3 hover:bg-gray-50 rounded-lg transition-colors">
                  <div className="flex-shrink-0 bg-blue-100 p-2 rounded-lg">
                    {getActivityIcon(activity.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-900">{activity.message}</p>
                    <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Claims Overview */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Claims Overview</h2>
              <button className="text-blue-600 hover:text-blue-700 font-medium text-sm">
                Manage Claims
              </button>
            </div>
            
            <div className="space-y-4">
              {claimsOverview.map((claim, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    {claim.status === 'Approved' ? (
                      <CheckCircle className="h-5 w-5 text-green-600" />
                    ) : claim.status === 'Rejected' ? (
                      <AlertTriangle className="h-5 w-5 text-red-600" />
                    ) : (
                      <FileText className="h-5 w-5 text-blue-600" />
                    )}
                    <span className="font-medium text-gray-900">{claim.status}</span>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${claim.color}`}>
                    {claim.count}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Management Actions */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Management Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
            <button className="flex flex-col items-center p-4 border border-gray-200 rounded-lg hover:bg-blue-50 hover:border-blue-300 transition-all">
              <Users className="h-8 w-8 text-blue-600 mb-2" />
              <span className="font-medium text-gray-900 text-sm text-center">Manage Users</span>
            </button>
            <button className="flex flex-col items-center p-4 border border-gray-200 rounded-lg hover:bg-green-50 hover:border-green-300 transition-all">
              <Shield className="h-8 w-8 text-green-600 mb-2" />
              <span className="font-medium text-gray-900 text-sm text-center">Manage Policies</span>
            </button>
            <button className="flex flex-col items-center p-4 border border-gray-200 rounded-lg hover:bg-purple-50 hover:border-purple-300 transition-all">
              <CreditCard className="h-8 w-8 text-purple-600 mb-2" />
              <span className="font-medium text-gray-900 text-sm text-center">Process Claims</span>
            </button>
            <button className="flex flex-col items-center p-4 border border-gray-200 rounded-lg hover:bg-orange-50 hover:border-orange-300 transition-all">
              <TrendingUp className="h-8 w-8 text-orange-600 mb-2" />
              <span className="font-medium text-gray-900 text-sm text-center">View Reports</span>
            </button>
            <button className="flex flex-col items-center p-4 border border-gray-200 rounded-lg hover:bg-red-50 hover:border-red-300 transition-all">
              <AlertTriangle className="h-8 w-8 text-red-600 mb-2" />
              <span className="font-medium text-gray-900 text-sm text-center">System Alerts</span>
            </button>
            <button className="flex flex-col items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 hover:border-gray-300 transition-all">
              <FileText className="h-8 w-8 text-gray-600 mb-2" />
              <span className="font-medium text-gray-900 text-sm text-center">Settings</span>
            </button>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default AdminDashboard;