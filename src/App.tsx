import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { TenantProvider } from './contexts/TenantContext';
import ProtectedRoute from './components/auth/ProtectedRoute';
import ResponsiveLayout from './components/layout/ResponsiveLayout';
import ResponsiveDashboard from './components/layout/ResponsiveDashboard';
import { useResponsive } from './hooks/useResponsive';
import LoginPage from './pages/auth/LoginPage';
import SignupPage from './pages/auth/SignupPage';
import VerifyOTPPage from './pages/auth/VerifyOTPPage';
import ProfilePage from './pages/ProfilePage';
import KYCPage from './pages/KYCPage';
import PoliciesPage from './pages/PoliciesPage';
import ClaimsPage from './pages/ClaimsPage';
import SettingsPage from './pages/SettingsPage';
import UsersPage from './pages/admin/UsersPage';
import ReportsPage from './pages/admin/ReportsPage';
import MobilePolicies from './pages/mobile/MobilePolicies';
import QuotesPage from './pages/QuotesPage';
import MobileQuotes from './pages/mobile/MobileQuotes';

// Hook to detect route changes and close mobile menu
const useRouteChange = () => {
  const location = useLocation();
  React.useEffect(() => {
    // This will trigger when route changes
    window.dispatchEvent(new Event('routechange'));
  }, [location]);
};

// Responsive wrapper component
const ResponsivePageWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  useRouteChange();
  return (
    <ResponsiveLayout>
      {children}
    </ResponsiveLayout>
  );
};


// Responsive Policies
const ResponsivePolicies: React.FC = () => {
  const { isMobile } = useResponsive();
  useRouteChange();
  return isMobile ? <MobilePolicies /> : (
    <ResponsiveLayout>
      <PoliciesPage />
    </ResponsiveLayout>
  );
};

// Responsive Quotes
const ResponsiveQuotes: React.FC = () => {
  const { isMobile } = useResponsive();
  useRouteChange();
  return isMobile ? <MobileQuotes /> : (
    <ResponsiveLayout>
      <QuotesPage />
    </ResponsiveLayout>
  );
};

function App() {
  return (
    <TenantProvider>
      <AuthProvider>
        <Router>
          <div className="min-h-screen bg-gray-50">
            <Routes>
              {/* Public Routes */}
              <Route path="/login" element={<LoginPage />} />
              <Route path="/signup" element={<SignupPage />} />
              <Route path="/verify-otp" element={<VerifyOTPPage />} />
              
              {/* Protected Routes */}
              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute>
                    <ResponsiveDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/profile"
                element={
                  <ProtectedRoute>
                    <ResponsivePageWrapper>
                      <ProfilePage />
                    </ResponsivePageWrapper>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/kyc"
                element={
                  <ProtectedRoute>
                    <ResponsivePageWrapper>
                      <KYCPage />
                    </ResponsivePageWrapper>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/quotes"
                element={
                  <ProtectedRoute>
                    <ResponsiveQuotes />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/policies"
                element={
                  <ProtectedRoute>
                    <ResponsivePolicies />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/claims"
                element={
                  <ProtectedRoute>
                    <ResponsivePageWrapper>
                      <ClaimsPage />
                    </ResponsivePageWrapper>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/settings"
                element={
                  <ProtectedRoute>
                    <ResponsivePageWrapper>
                      <SettingsPage />
                    </ResponsivePageWrapper>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/users"
                element={
                  <ProtectedRoute>
                    <ResponsivePageWrapper>
                      <UsersPage />
                    </ResponsivePageWrapper>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/reports"
                element={
                  <ProtectedRoute>
                    <ResponsivePageWrapper>
                      <ReportsPage />
                    </ResponsivePageWrapper>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/help"
                element={
                  <ProtectedRoute>
                    <ResponsivePageWrapper>
                      <div className="p-6">
                        <h1 className="text-2xl font-bold text-gray-900 mb-4">Help & Support</h1>
                        <p className="text-gray-600">Contact our support team for assistance.</p>
                      </div>
                    </ResponsivePageWrapper>
                  </ProtectedRoute>
                }
              />
              
              {/* Default redirect */}
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
            </Routes>
          </div>
        </Router>
      </AuthProvider>
    </TenantProvider>
  );
}


export default App;