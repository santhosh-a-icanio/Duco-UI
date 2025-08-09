import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import {
  LayoutDashboard,
  FileText,
  CreditCard,
  Calculator,
  Settings,
  Users,
  Shield,
  BarChart3,
  UserCheck,
  HelpCircle,
  LogOut,
  Calculator as QuoteIcon
} from 'lucide-react';

interface MobileNavigationProps {
  isOpen: boolean;
  onClose: () => void;
}

const MobileNavigation: React.FC<MobileNavigationProps> = ({ isOpen, onClose }) => {
  const { user, logout } = useAuth();
  const location = useLocation();

  const getMenuItems = () => {
    const baseItems = [
      { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
      { icon: FileText, label: 'Profile', path: '/profile' },
      { icon: UserCheck, label: 'KYC Verification', path: '/kyc' },
    ];

    switch (user?.role) {
      case 'super_admin':
        return [
          ...baseItems,
          { icon: Users, label: 'Users', path: '/users' },
          { icon: Shield, label: 'Policies', path: '/policies' },
          { icon: CreditCard, label: 'Claims', path: '/claims' },
          { icon: BarChart3, label: 'Reports', path: '/reports' },
          { icon: Settings, label: 'Settings', path: '/settings' },
        ];

      case 'admin':
        return [
          ...baseItems,
          { icon: Users, label: 'Users', path: '/users' },
          { icon: Shield, label: 'Policies', path: '/policies' },
          { icon: CreditCard, label: 'Claims', path: '/claims' },
          { icon: BarChart3, label: 'Reports', path: '/reports' },
          { icon: Settings, label: 'Settings', path: '/settings' },
        ];

      case 'partner':
        return [
          ...baseItems,
          { icon: Users, label: 'Leads', path: '/leads' },
          { icon: Calculator, label: 'Quotes', path: '/quotes' },
          { icon: Shield, label: 'Policies', path: '/policies' },
          { icon: CreditCard, label: 'Commissions', path: '/commissions' },
        ];

      case 'customer':
      default:
        return [
          ...baseItems,
          { icon: QuoteIcon, label: 'Get Quotes', path: '/quotes' },
          { icon: Shield, label: 'My Policies', path: '/policies' },
          { icon: CreditCard, label: 'Claims', path: '/claims' },
          { icon: Settings, label: 'Settings', path: '/settings' },
        ];
    }
  };

  const menuItems = getMenuItems();

  const handleMenuItemClick = () => {
    onClose();
  };

  const handleLogout = () => {
    logout();
    onClose();
  };

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div className={`fixed left-0 top-0 h-full w-80 bg-white shadow-lg z-50 transform transition-transform duration-300 ease-in-out ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-900 to-blue-800 p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">Menu</h2>
            <button 
              onClick={onClose}
              className="text-white hover:text-gray-300 text-2xl font-bold w-8 h-8 flex items-center justify-center"
              aria-label="Close menu"
            >
              ×
            </button>
          </div>
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-blue-700 rounded-full flex items-center justify-center">
              {user?.profileImage ? (
                <img src={user.profileImage} alt="Profile" className="w-12 h-12 rounded-full object-cover" />
              ) : (
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-lg">{user?.name?.charAt(0) || 'U'}</span>
                </div>
              )}
            </div>
            <div>
              <p className="font-semibold">{user?.name}</p>
              <p className="text-sm text-blue-200 capitalize">{user?.role?.replace('_', ' ')}</p>
            </div>
          </div>
        </div>

        {/* Menu Items */}
        <nav className="p-4 flex-1 overflow-y-auto">
          <div className="space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={handleMenuItemClick}
                  className={`flex items-center px-4 py-3 text-base font-medium rounded-lg transition-all duration-200 ${
                    isActive
                      ? 'bg-orange-50 text-orange-700 border-l-4 border-orange-500'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  <Icon className={`mr-4 h-6 w-6 ${isActive ? 'text-orange-700' : 'text-gray-400'}`} />
                  {item.label}
                </Link>
              );
            })}
          </div>

          {/* Bottom Section */}
          <div className="mt-8 pt-4 border-t border-gray-200">
            <Link
              to="/help"
              onClick={handleMenuItemClick}
              className="flex items-center px-4 py-3 text-base font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900 rounded-lg transition-all duration-200"
            >
              <HelpCircle className="mr-4 h-6 w-6 text-gray-400" />
              Help & Support
            </Link>
            <button
              onClick={handleLogout}
              className="w-full flex items-center px-4 py-3 text-base font-medium text-red-600 hover:bg-red-50 rounded-lg transition-all duration-200 mt-2"
            >
              <LogOut className="mr-4 h-6 w-6 text-red-500" />
              Logout
            </button>
          </div>
        </nav>
      </div>
    </>
  );
};

export default MobileNavigation;