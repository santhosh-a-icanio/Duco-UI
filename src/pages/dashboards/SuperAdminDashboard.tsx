import React from 'react';
import Layout from '../../components/layout/Layout';
import { useAuth } from '../../contexts/AuthContext';
import { 
  Building, 
  Users, 
  Globe, 
  DollarSign,
  TrendingUp,
  Server,
  Shield,
  Settings
} from 'lucide-react';

const SuperAdminDashboard: React.FC = () => {
  const { user } = useAuth();

  const stats = [
    { label: 'Total Tenants', value: '47', icon: Building, color: 'bg-blue-500', change: '+3 this month' },
    { label: 'Active Users', value: '12,847', icon: Users, color: 'bg-green-500', change: '+1,234 this month' },
    { label: 'Monthly Revenue', value: '₹2.4Cr', icon: DollarSign, color: 'bg-purple-500', change: '+18% growth' },
    { label: 'System Health', value: '99.9%', icon: Server, color: 'bg-emerald-500', change: 'Excellent' }
  ];

  const tenants = [
    { id: 1, name: 'InsuranceHub Pro', domain: 'insurancehub.com', users: 2547, status: 'Active', plan: 'Enterprise' },
    { id: 2, name: 'SecureLife Insurance', domain: 'securelife.in', users: 1823, status: 'Active', plan: 'Professional' },
    { id: 3, name: 'HealthFirst Partners', domain: 'healthfirst.co', users: 956, status: 'Active', plan: 'Standard' },
    { id: 4, name: 'AutoProtect Plus', domain: 'autoprotect.net', users: 654, status: 'Trial', plan: 'Trial' }
  ];

  const systemAlerts = [
    { id: 1, type: 'warning', message: 'High API usage detected for tenant: InsuranceHub Pro', time: '5 minutes ago' },
    { id: 2, type: 'info', message: 'New tenant registration: FastClaim Insurance', time: '2 hours ago' },
    { id: 3, type: 'success', message: 'System backup completed successfully', time: '6 hours ago' }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active': return 'bg-green-100 text-green-800';
      case 'Trial': return 'bg-blue-100 text-blue-800';
      case 'Suspended': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPlanColor = (plan: string) => {
    switch (plan) {
      case 'Enterprise': return 'bg-purple-100 text-purple-800';
      case 'Professional': return 'bg-blue-100 text-blue-800';
      case 'Standard': return 'bg-green-100 text-green-800';
      case 'Trial': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'warning': return '⚠️';
      case 'success': return '✅';
      case 'info': return 'ℹ️';
      default: return '📋';
    }
  };

  return (
    <Layout>
      <div className="space-y-6">
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-8 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2">Super Admin Console</h1>
              <p className="text-indigo-100 text-lg">Welcome back, {user?.name}</p>
              <p className="text-indigo-200 text-sm mt-1">Manage the entire SAAS platform ecosystem</p>
            </div>
            <div className="hidden md:block">
              <div className="bg-white/20 rounded-full p-4">
                <Globe className="h-16 w-16 text-white" />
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
              </div>
              <p className="text-gray-500 text-sm font-medium">{stat.label}</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
              <p className="text-xs text-gray-600 mt-2">{stat.change}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Tenant Management */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Tenant Overview</h2>
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center text-sm">
                <Building className="h-4 w-4 mr-2" />
                Add Tenant
              </button>
            </div>
            
            <div className="space-y-4">
              {tenants.map((tenant) => (
                <div key={tenant.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-gray-900">{tenant.name}</h3>
                    <div className="flex items-center space-x-2">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPlanColor(tenant.plan)}`}>
                        {tenant.plan}
                      </span>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(tenant.status)}`}>
                        {tenant.status}
                      </span>
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm mb-1">{tenant.domain}</p>
                  <p className="text-gray-500 text-sm">{tenant.users} users</p>
                </div>
              ))}
            </div>
          </div>

          {/* System Alerts */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">System Alerts</h2>
              <button className="text-blue-600 hover:text-blue-700 font-medium text-sm">
                View All
              </button>
            </div>
            
            <div className="space-y-4">
              {systemAlerts.map((alert) => (
                <div key={alert.id} className="flex items-start space-x-3 p-3 hover:bg-gray-50 rounded-lg transition-colors">
                  <div className="flex-shrink-0 text-lg">
                    {getAlertIcon(alert.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-900">{alert.message}</p>
                    <p className="text-xs text-gray-500 mt-1">{alert.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* System Management */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">System Management</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
            <button className="flex flex-col items-center p-4 border border-gray-200 rounded-lg hover:bg-blue-50 hover:border-blue-300 transition-all">
              <Building className="h-8 w-8 text-blue-600 mb-2" />
              <span className="font-medium text-gray-900 text-sm text-center">Manage Tenants</span>
            </button>
            <button className="flex flex-col items-center p-4 border border-gray-200 rounded-lg hover:bg-green-50 hover:border-green-300 transition-all">
              <Users className="h-8 w-8 text-green-600 mb-2" />
              <span className="font-medium text-gray-900 text-sm text-center">User Analytics</span>
            </button>
            <button className="flex flex-col items-center p-4 border border-gray-200 rounded-lg hover:bg-purple-50 hover:border-purple-300 transition-all">
              <DollarSign className="h-8 w-8 text-purple-600 mb-2" />
              <span className="font-medium text-gray-900 text-sm text-center">Billing</span>
            </button>
            <button className="flex flex-col items-center p-4 border border-gray-200 rounded-lg hover:bg-orange-50 hover:border-orange-300 transition-all">
              <TrendingUp className="h-8 w-8 text-orange-600 mb-2" />
              <span className="font-medium text-gray-900 text-sm text-center">Analytics</span>
            </button>
            <button className="flex flex-col items-center p-4 border border-gray-200 rounded-lg hover:bg-red-50 hover:border-red-300 transition-all">
              <Server className="h-8 w-8 text-red-600 mb-2" />
              <span className="font-medium text-gray-900 text-sm text-center">Infrastructure</span>
            </button>
            <button className="flex flex-col items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 hover:border-gray-300 transition-all">
              <Settings className="h-8 w-8 text-gray-600 mb-2" />
              <span className="font-medium text-gray-900 text-sm text-center">System Config</span>
            </button>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default SuperAdminDashboard;