import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface Tenant {
  id: string;
  name: string;
  domain: string;
  logo?: string;
  primaryColor: string;
  secondaryColor: string;
  settings: {
    allowCustomerRegistration: boolean;
    requireKYC: boolean;
    enableReferrals: boolean;
  };
}

interface TenantContextType {
  tenant: Tenant | null;
  setTenant: (tenant: Tenant) => void;
}

const TenantContext = createContext<TenantContextType | undefined>(undefined);

export const useTenant = () => {
  const context = useContext(TenantContext);
  if (context === undefined) {
    throw new Error('useTenant must be used within a TenantProvider');
  }
  return context;
};

interface TenantProviderProps {
  children: ReactNode;
}

export const TenantProvider: React.FC<TenantProviderProps> = ({ children }) => {
  const [tenant, setTenant] = useState<Tenant | null>(null);

  useEffect(() => {
    // In a real app, determine tenant from domain/subdomain
    const mockTenant: Tenant = {
      id: 'tenant_1',
      name: 'Duco Insure',
      domain: 'demo.insurancehub.com',
      logo: 'https://images.pexels.com/photos/3951628/pexels-photo-3951628.jpeg?auto=compress&cs=tinysrgb&w=100',
      primaryColor: '#1E40AF',
      secondaryColor: '#0D9488',
      settings: {
        allowCustomerRegistration: true,
        requireKYC: true,
        enableReferrals: true
      }
    };
    
    setTenant(mockTenant);
  }, []);

  const value = {
    tenant,
    setTenant
  };

  return <TenantContext.Provider value={value}>{children}</TenantContext.Provider>;
};