import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Calculator, Heart, User, ShoppingCart } from 'lucide-react';

const MobileBottomNav: React.FC = () => {
  const location = useLocation();

  const navItems = [
    { icon: Home, label: 'Home', path: '/dashboard' },
    { icon: Calculator, label: 'Quotes', path: '/quotes' },
    { icon: Heart, label: 'Saved', path: '/policies' },
    { icon: User, label: 'Account', path: '/profile' },
    { icon: ShoppingCart, label: 'Cart', path: '/claims' }
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-30 safe-area-inset-bottom">
      <div className="flex items-center justify-around py-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex flex-col items-center py-2 px-3 min-w-0 flex-1 transition-colors ${
                isActive ? 'text-orange-600' : 'text-gray-500'
              }`}
            >
              <Icon className={`h-6 w-6 mb-1 ${isActive ? 'text-orange-600' : 'text-gray-500'}`} />
              <span className={`text-xs font-medium ${isActive ? 'text-orange-600' : 'text-gray-500'}`}>
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default MobileBottomNav;