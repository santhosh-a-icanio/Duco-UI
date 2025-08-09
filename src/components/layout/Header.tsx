import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useTenant } from '../../contexts/TenantContext';
import { Bell, User, LogOut, Shield, Search, ShoppingCart, Menu } from 'lucide-react';

const Header: React.FC = () => {
  const { user, logout } = useAuth();
  const { tenant } = useTenant();

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'super_admin': return 'bg-purple-100 text-purple-800';
      case 'admin': return 'bg-red-100 text-red-800';
      case 'partner': return 'bg-blue-100 text-blue-800';
      case 'customer': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <header className="bg-gradient-to-r from-blue-900 to-blue-800 shadow-lg fixed top-0 right-0 left-0 z-50">
      <div className="px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2">
              <Shield className="h-8 w-8 text-white" />
              <div>
                <h1 className="text-xl font-bold text-white">{tenant?.name}</h1>
                <p className="text-xs text-blue-200">{tenant?.domain}</p>
              </div>
            </div>
            
            {/* Search Bar - Amazon Style */}
            <div className="hidden md:flex flex-1 max-w-2xl">
              <div className="relative w-full">
                <input
                  type="text"
                  placeholder="Search insurance plans..."
                  className="w-full px-4 py-2 pl-4 pr-12 rounded-lg border-0 focus:ring-2 focus:ring-orange-400 focus:outline-none"
                />
                <button className="absolute right-0 top-0 h-full px-4 bg-orange-400 hover:bg-orange-500 rounded-r-lg transition-colors">
                  <Search className="h-5 w-5 text-white" />
                </button>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-6">
            {/* Location */}
            <div className="hidden md:block text-white">
              <p className="text-xs text-blue-200">Deliver to</p>
              <p className="text-sm font-medium">New York 10001</p>
            </div>
            
            {/* Notifications */}
            <button className="relative p-2 text-white hover:text-blue-200 transition-colors">
              <Bell className="h-6 w-6" />
              <span className="absolute top-1 right-1 h-2 w-2 bg-red-500 rounded-full"></span>
            </button>
            
            {/* Cart */}
            <button className="relative p-2 text-white hover:text-blue-200 transition-colors">
              <ShoppingCart className="h-6 w-6" />
              <span className="absolute -top-1 -right-1 bg-orange-400 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">2</span>
            </button>

            <div className="flex items-center space-x-3 border-l border-blue-700 pl-4">
              <div className="text-right">
                <p className="text-sm font-medium text-white">{user?.name}</p>
                <div className="flex items-center space-x-2">
                  <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getRoleColor(user?.role || '')}`}>
                    {user?.role?.replace('_', ' ').toUpperCase()}
                  </span>
                  {user?.kycStatus === 'verified' && (
                    <div className="h-2 w-2 bg-green-400 rounded-full" title="KYC Verified"></div>
                  )}
                </div>
              </div>

              <div className="h-10 w-10 bg-blue-700 rounded-full flex items-center justify-center border-2 border-blue-600">
                {user?.profileImage ? (
                  <img src={user.profileImage} alt="Profile" className="h-10 w-10 rounded-full object-cover" />
                ) : (
                  <User className="h-5 w-5 text-white" />
                )}
              </div>

              <button
                onClick={logout}
                className="p-2 text-white hover:text-red-300 transition-colors"
                title="Logout"
              >
                <LogOut className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;