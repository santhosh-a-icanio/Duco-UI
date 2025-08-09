import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useTenant } from '../../contexts/TenantContext';
import { Bell, Search, ShoppingCart, Menu, MapPin, Shield } from 'lucide-react';

interface MobileHeaderProps {
  onMenuToggle: () => void;
}

const MobileHeader: React.FC<MobileHeaderProps> = ({ onMenuToggle }) => {
  const { user } = useAuth();
  const { tenant } = useTenant();

  return (
    <div className="bg-gradient-to-r from-blue-900 to-blue-800 text-white fixed top-0 left-0 right-0 z-30 shadow-lg">
      {/* Top Bar */}
      <div className="flex items-center justify-between px-4 py-3">
        <button 
          onClick={onMenuToggle} 
          className="p-2 hover:bg-blue-700 rounded-lg transition-colors active:bg-blue-600 touch-manipulation"
          aria-label="Open menu"
        >
          <Menu className="h-6 w-6" />
        </button>
        
        <div className="flex items-center space-x-1">
          <Shield className="h-8 w-8 text-white" />
          <span className="font-bold text-lg">{tenant?.name}</span>
        </div>

        <div className="flex items-center space-x-3">
          <button className="relative p-2 hover:bg-blue-700 rounded-lg transition-colors">
            <Bell className="h-5 w-5" />
            <span className="absolute top-1 right-1 h-2 w-2 bg-red-500 rounded-full"></span>
          </button>
          <button className="relative p-2 hover:bg-blue-700 rounded-lg transition-colors">
            <ShoppingCart className="h-5 w-5" />
            <span className="absolute -top-1 -right-1 bg-orange-400 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">2</span>
          </button>
        </div>
      </div>

      {/* Location Bar */}
      <div className="px-4 py-2 bg-blue-800">
        <div className="flex items-center space-x-2">
          <MapPin className="h-4 w-4 text-blue-200" />
          <div>
            <p className="text-xs text-blue-200">Deliver to</p>
            <p className="text-sm font-medium">New York 10001</p>
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="px-4 py-3">
        <div className="relative">
          <input
            type="text"
            placeholder="Search insurance plans..."
            className="w-full px-4 py-3 pl-4 pr-12 rounded-lg border-0 text-gray-900 focus:ring-2 focus:ring-orange-400 focus:outline-none"
          />
          <button className="absolute right-0 top-0 h-full px-4 bg-orange-400 hover:bg-orange-500 rounded-r-lg transition-colors">
            <Search className="h-5 w-5 text-white" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default MobileHeader;