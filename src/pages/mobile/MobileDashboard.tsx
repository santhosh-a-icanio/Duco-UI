import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import MobileLayout from '../../components/mobile/MobileLayout';
import { 
  Shield, 
  Heart, 
  Car, 
  Plane, 
  AlertTriangle,
  TrendingUp,
  Users,
  CreditCard,
  Calculator,
  FileText,
  ChevronRight,
  Star
} from 'lucide-react';

const MobileDashboard: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const insuranceCategories = [
    { id: 'health', name: 'Health', icon: Heart, color: 'bg-red-500', plans: '50+ Plans' },
    { id: 'motor', name: 'Motor', icon: Car, color: 'bg-blue-500', plans: '30+ Plans' },
    { id: 'travel', name: 'Travel', icon: Plane, color: 'bg-green-500', plans: '20+ Plans' },
    { id: 'accident', name: 'Accident', icon: AlertTriangle, color: 'bg-orange-500', plans: '15+ Plans' }
  ];

  const quickActions = [
    { icon: Calculator, label: 'Compare Plans', color: 'bg-blue-500' },
    { icon: FileText, label: 'My Policies', color: 'bg-green-500' },
    { icon: CreditCard, label: 'Claims', color: 'bg-purple-500' },
    { icon: TrendingUp, label: 'Renewals', color: 'bg-orange-500' }
  ];

  const featuredPlans = [
    {
      id: 1,
      name: 'Star Health Comprehensive',
      provider: 'Star Health',
      premium: '₹15,000',
      coverage: '₹5,00,000',
      rating: 4.5,
      image: 'https://images.pexels.com/photos/4386466/pexels-photo-4386466.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      id: 2,
      name: 'Bajaj Allianz Motor',
      provider: 'Bajaj Allianz',
      premium: '₹8,500',
      coverage: '₹8,00,000',
      rating: 4.4,
      image: 'https://images.pexels.com/photos/170811/pexels-photo-170811.jpeg?auto=compress&cs=tinysrgb&w=300'
    }
  ];

  const handleCategoryClick = (categoryId: string) => {
    navigate('/compare', { state: { selectedCategory: categoryId } });
  };

  const handleQuickActionClick = (path: string) => {
    navigate(path);
  };

  return (
    <MobileLayout>
      <div className="space-y-6 pt-48">
        {/* Welcome Banner */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-6 text-white shadow-lg">
          <h1 className="text-2xl font-bold mb-2">Welcome, {user?.name}!</h1>
          <p className="text-blue-100">Find the perfect insurance plan for you</p>
        </div>

        {/* Insurance Categories */}
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-4">Insurance Categories</h2>
          <div className="grid grid-cols-2 gap-4">
            {insuranceCategories.map((category) => {
              const Icon = category.icon;
              return (
                <button 
                  key={category.id} 
                  className="bg-white rounded-xl p-4 shadow-md hover:shadow-lg transition-shadow text-left"
                  onClick={() => handleCategoryClick(category.id)}
                >
                  <div className={`${category.color} w-12 h-12 rounded-full flex items-center justify-center mb-3`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-1">{category.name}</h3>
                  <p className="text-sm text-gray-500">{category.plans}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Quick Actions */}
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 gap-4">
            {quickActions.map((action, index) => {
              const Icon = action.icon;
              
              return (
                <button 
                  key={index} 
                  className="bg-white rounded-xl p-4 shadow-md flex items-center space-x-3 hover:shadow-lg transition-shadow"
                  onClick={() => handleQuickActionClick(action.path)}
                >
                  <div className={`${action.color} w-10 h-10 rounded-full flex items-center justify-center`}>
                    <Icon className="h-5 w-5 text-white" />
                  </div>
                  <span className="font-medium text-gray-900 text-sm">{action.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Featured Plans */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-900">Featured Plans</h2>
            <button 
              className="text-orange-600 font-medium text-sm"
              onClick={() => navigate('/compare')}
            >
              View All
            </button>
          </div>
          <div className="space-y-4">
            {featuredPlans.map((plan) => (
              <div key={plan.id} className="bg-white rounded-xl shadow-md overflow-hidden">
                <div className="flex">
                  <img src={plan.image} alt={plan.name} className="w-24 h-24 object-cover" />
                  <div className="flex-1 p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold text-gray-900 text-sm">{plan.name}</h3>
                      <div className="flex items-center">
                        <Star className="h-4 w-4 text-yellow-400 fill-current" />
                        <span className="text-xs text-gray-600 ml-1">{plan.rating}</span>
                      </div>
                    </div>
                    <p className="text-gray-600 text-xs mb-2">{plan.provider}</p>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-lg font-bold text-green-600">{plan.premium}</p>
                        <p className="text-xs text-gray-500">per year</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-semibold text-gray-900">{plan.coverage}</p>
                        <p className="text-xs text-gray-500">coverage</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        {user?.role === 'customer' && (
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Activity</h2>
            <div className="bg-white rounded-xl shadow-md p-4">
              <div className="flex items-center justify-between py-3 border-b border-gray-100">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <Shield className="h-5 w-5 text-green-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900 text-sm">Policy Renewed</p>
                    <p className="text-xs text-gray-500">Health Insurance Premium</p>
                  </div>
                </div>
                <button onClick={() => navigate('/policies')}>
                  <ChevronRight className="h-5 w-5 text-gray-400" />
                </button>
              </div>
              <div className="flex items-center justify-between py-3">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                    <CreditCard className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900 text-sm">Claim Approved</p>
                    <p className="text-xs text-gray-500">₹25,000 approved</p>
                  </div>
                </div>
                <button onClick={() => navigate('/claims')}>
                  <ChevronRight className="h-5 w-5 text-gray-400" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </MobileLayout>
  );
};

export default MobileDashboard;