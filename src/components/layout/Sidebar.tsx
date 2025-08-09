import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  FileText,
  CreditCard,
  Settings,
  HelpCircle,
  Building,
  UserCheck,
  Calculator,
  BarChart3,
  Shield,
  Globe,
  Calculator as QuoteIcon
} from 'lucide-react';

const Sidebar: React.FC = () => {
  const { user } = useAuth();
  const location = useLocation();

  const getMenuItems = () => {
    const baseItems = [
      { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
      { icon: FileText, label: 'Portfolio Management', path: '/profile' },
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
          { icon: FileText, label: 'Policies', path: '/policies' },
          { icon: CreditCard, label: 'Claims', path: '/claims' },
          { icon: BarChart3, label: 'Reports', path: '/reports' },
          { icon: Settings, label: 'Settings', path: '/settings' },
        ];

      case 'partner':
        return [
          ...baseItems,
          { icon: Users, label: 'Leads', path: '/leads' },
          { icon: Calculator, label: 'Quotes', path: '/quotes' },
          { icon: FileText, label: 'Policies', path: '/policies' },
          { icon: CreditCard, label: 'Commissions', path: '/commissions' },
        ];

      case 'customer':
      default:
        return [
          ...baseItems,
          { icon: QuoteIcon, label: 'Get Quotes', path: '/quotes' },
          { icon: FileText, label: 'My Policies', path: '/policies' },
          { icon: CreditCard, label: 'Claims', path: '/claims' },
          { icon: Settings, label: 'Settings', path: '/settings' },
        ];
    }
  };

  const menuItems = getMenuItems();

  return (
    <aside className="fixed left-0 top-20 h-full w-64 bg-white shadow-lg border-r border-gray-200 z-40">
      <nav className="mt-8">
        <div className="px-4 space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-all duration-200 ${
                  isActive
                    ? 'bg-orange-50 text-orange-700 border-r-4 border-orange-500'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                <Icon className={`mr-3 h-5 w-5 ${isActive ? 'text-orange-700' : 'text-gray-400'}`} />
                {item.label}
              </Link>
            );
          })}
        </div>

        <div className="mt-8 pt-8 border-t border-gray-200">
          <div className="px-4 space-y-1">
            <Link
              to="/help"
              className="flex items-center px-4 py-3 text-sm font-medium text-gray-600 rounded-lg hover:bg-gray-50 hover:text-gray-900 transition-colors"
            >
              <HelpCircle className="mr-3 h-5 w-5 text-gray-400" />
              Help & Support
            </Link>
          </div>
        </div>
      </nav>
    </aside>
  );
};

export default Sidebar;