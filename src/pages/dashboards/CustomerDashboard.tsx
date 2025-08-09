import React from 'react';
import Layout from '../../components/layout/Layout';
import { useAuth } from '../../contexts/AuthContext';
import { 
  Shield, 
  Calculator, 
  FileText, 
  CreditCard, 
  TrendingUp, 
  Clock,
  CheckCircle,
  AlertTriangle
} from 'lucide-react';

const CustomerDashboard: React.FC = () => {
  const { user } = useAuth();

  const stats = [
    { label: 'Active Policies', value: '3', icon: Shield, color: 'bg-blue-500' },
    { label: 'Claims Filed', value: '1', icon: CreditCard, color: 'bg-green-500' },
    { label: 'Premium Paid', value: '₹45,000', icon: TrendingUp, color: 'bg-purple-500' },
    { label: 'Renewals Due', value: '1', icon: Clock, color: 'bg-orange-500' }
  ];

  const policies = [
    {
      id: 1,
      name: 'Health Insurance Premium',
      provider: 'Star Health',
      premium: '₹15,000',
      expiry: '2024-12-15',
      status: 'Active',
      coverage: '₹5,00,000'
    },
    {
      id: 2,
      name: 'Term Life Insurance',
      provider: 'LIC India',
      premium: '₹25,000',
      expiry: '2024-11-30',
      status: 'Active',
      coverage: '₹50,00,000'
    },
    {
      id: 3,
      name: 'Motor Insurance',
      provider: 'Bajaj Allianz',
      premium: '₹5,000',
      expiry: '2024-10-20',
      status: 'Expiring Soon',
      coverage: '₹8,00,000'
    }
  ];

  const recentClaims = [
    {
      id: 1,
      policy: 'Health Insurance Premium',
      amount: '₹25,000',
      status: 'Under Review',
      date: '2024-01-15'
    }
  ];

  return (
    <Layout>
      <div className="space-y-6">
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-8 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2">Welcome back, {user?.name}!</h1>
              <p className="text-blue-100 text-lg">Manage your insurance policies with ease</p>
            </div>
            <div className="hidden md:block">
              <img 
                src="https://images.pexels.com/photos/5473955/pexels-photo-5473955.jpeg?auto=compress&cs=tinysrgb&w=200" 
                alt="Insurance" 
                className="w-32 h-32 rounded-full object-cover border-4 border-white/20"
              />
            </div>
          </div>
          
          {user?.kycStatus !== 'verified' && (
            <div className="mt-6 bg-yellow-500/20 border border-yellow-300/30 rounded-lg p-4">
              <div className="flex items-center">
                <AlertTriangle className="h-5 w-5 text-yellow-200 mr-3" />
                <span className="text-yellow-100">Complete your KYC verification to access all features</span>
              </div>
            </div>
          )}
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-500 text-sm font-medium">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                </div>
                <div className={`${stat.color} p-3 rounded-full`}>
                  <stat.icon className="h-6 w-6 text-white" />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Policies Section */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">My Policies</h2>
              <button className="text-blue-600 hover:text-blue-700 font-medium text-sm">
                View All
              </button>
            </div>
            
            <div className="space-y-4">
              {policies.map((policy) => (
                <div key={policy.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-gray-900">{policy.name}</h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      policy.status === 'Active' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-orange-100 text-orange-800'
                    }`}>
                      {policy.status}
                    </span>
                  </div>
                  <p className="text-gray-600 text-sm mb-2">{policy.provider}</p>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Premium: <strong>{policy.premium}</strong></span>
                    <span className="text-gray-500">Expires: <strong>{policy.expiry}</strong></span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Claims */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Recent Claims</h2>
              <button className="text-blue-600 hover:text-blue-700 font-medium text-sm">
                File New Claim
              </button>
            </div>
            
            {recentClaims.length > 0 ? (
              <div className="space-y-4">
                {recentClaims.map((claim) => (
                  <div key={claim.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold text-gray-900">{claim.policy}</h3>
                      <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs font-medium">
                        {claim.status}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>Amount: <strong>{claim.amount}</strong></span>
                      <span>Filed: {claim.date}</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <CreditCard className="mx-auto h-12 w-12 text-gray-300 mb-4" />
                <p className="text-gray-500">No claims filed yet</p>
              </div>
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-blue-50 hover:border-blue-300 transition-all">
              <Calculator className="h-6 w-6 text-blue-600 mr-3" />
              <span className="font-medium text-gray-900">Compare Plans</span>
            </button>
            <button className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-green-50 hover:border-green-300 transition-all">
              <FileText className="h-6 w-6 text-green-600 mr-3" />
              <span className="font-medium text-gray-900">Renew Policy</span>
            </button>
            <button className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-purple-50 hover:border-purple-300 transition-all">
              <CreditCard className="h-6 w-6 text-purple-600 mr-3" />
              <span className="font-medium text-gray-900">File Claim</span>
            </button>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default CustomerDashboard;