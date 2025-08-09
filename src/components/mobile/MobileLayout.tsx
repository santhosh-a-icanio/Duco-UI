import React, { useState, ReactNode } from 'react';
import MobileHeader from './MobileHeader';
import MobileNavigation from './MobileNavigation';
import MobileBottomNav from './MobileBottomNav';

interface MobileLayoutProps {
  children: ReactNode;
  showBottomNav?: boolean;
}

const MobileLayout: React.FC<MobileLayoutProps> = ({ children, showBottomNav = true }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleMenuToggle = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleMenuClose = () => {
    setIsMenuOpen(false);
  };

  // Close menu when route changes
  React.useEffect(() => {
    const handleRouteChange = () => {
      setIsMenuOpen(false);
    };

    window.addEventListener('popstate', handleRouteChange);
    
    return () => {
      window.removeEventListener('popstate', handleRouteChange);
    };
  }, []);

  // Close menu when location changes (for programmatic navigation)
  React.useEffect(() => {
    setIsMenuOpen(false);
  }, [window.location.pathname]);

  return (
    <div className="min-h-screen bg-gray-50 relative">
      <MobileHeader onMenuToggle={handleMenuToggle} />
      <MobileNavigation isOpen={isMenuOpen} onClose={handleMenuClose} />
      
      <main className={`${showBottomNav ? 'pb-20' : 'pb-4'} pt-4 transition-all duration-300 ${isMenuOpen ? 'opacity-50 pointer-events-none' : 'opacity-100'}`}>
        <div className="px-4">
          {children}
        </div>
      </main>
      
      {showBottomNav && <MobileBottomNav />}
      
      {/* Prevent body scroll when menu is open */}
      {isMenuOpen && (
        <style jsx>{`
          body {
            overflow: hidden;
          }
        `}</style>
      )}
    </div>
  );
};

export default MobileLayout;