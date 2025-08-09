import React, { ReactNode } from 'react';
import { useResponsive } from '../../hooks/useResponsive';
import Layout from './Layout';
import MobileLayout from '../mobile/MobileLayout';

interface ResponsiveLayoutProps {
  children: ReactNode;
  showSidebar?: boolean;
  showBottomNav?: boolean;
}

const ResponsiveLayout: React.FC<ResponsiveLayoutProps> = ({ 
  children, 
  showSidebar = true, 
  showBottomNav = true 
}) => {
  const { isMobile } = useResponsive();

  if (isMobile) {
    return (
      <MobileLayout showBottomNav={showBottomNav}>
        {children}
      </MobileLayout>
    );
  }

  return (
    <Layout showSidebar={showSidebar}>
      {children}
    </Layout>
  );
};

export default ResponsiveLayout;