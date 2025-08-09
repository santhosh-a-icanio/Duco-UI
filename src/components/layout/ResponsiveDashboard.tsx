import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useResponsive } from '../../hooks/useResponsive';
import CustomerDashboard from '../../pages/dashboards/CustomerDashboard';
import PartnerDashboard from '../../pages/dashboards/PartnerDashboard';
import AdminDashboard from '../../pages/dashboards/AdminDashboard';
import SuperAdminDashboard from '../../pages/dashboards/SuperAdminDashboard';
import MobileDashboard from '../../pages/mobile/MobileDashboard';

const ResponsiveDashboard: React.FC = () => {
  const { user } = useAuth();
  const { isMobile } = useResponsive();
  const role = user?.role || localStorage.getItem('userRole');

  if (isMobile) {
    return <MobileDashboard />;
  }

  switch (role) {
    case 'super_admin':
      return <SuperAdminDashboard />;
    case 'admin':
      return <AdminDashboard />;
    case 'partner':
      return <PartnerDashboard />;
    case 'customer':
    default:
      return <CustomerDashboard />;
  }
};

export default ResponsiveDashboard;