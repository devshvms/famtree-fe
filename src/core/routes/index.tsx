import { Routes, Route, Navigate } from 'react-router-dom';
import { Layout, ProtectedRoute } from '@shared/components';
import { LoginPage, RegisterPage, FirstLoginPage } from '@features/auth';
import { 
  AboutPage, 
  ContactPage, 
  FAQPage, 
  DocumentationPage, 
  TermsPage, 
  PrivacyPage, 
  PricingPage,
  GettingStartedPage,
  SampleTreePage
} from '@features/info';
import { DashboardPage, FamilyTreePage, ProfilePage, UsersPage, AuditLogsPage } from '@features/dashboard';
import { UserRole } from '@core/types/auth.types';
import { isFeatureEnabled } from '@core/config/featureFlags';

export const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/auth/first-login" element={<FirstLoginPage />} />

      <Route path="/" element={<Layout />}>
        <Route index element={<AboutPage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="getting-started" element={<GettingStartedPage />} />
        <Route path="sample-tree" element={<SampleTreePage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="faq" element={<FAQPage />} />
        <Route path="documentation" element={<DocumentationPage />} />
        <Route path="terms" element={<TermsPage />} />
        <Route path="privacy" element={<PrivacyPage />} />
        {isFeatureEnabled('pricingPage') && (
          <Route path="pricing" element={<PricingPage />} />
        )}
      </Route>

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Layout>
              <DashboardPage />
            </Layout>
          </ProtectedRoute>
        }
      />
      
      <Route
        path="/dashboard/family-tree"
        element={
          <ProtectedRoute>
            <Layout>
              <FamilyTreePage />
            </Layout>
          </ProtectedRoute>
        }
      />
      
      <Route
        path="/dashboard/profile"
        element={
          <ProtectedRoute>
            <Layout>
              <ProfilePage />
            </Layout>
          </ProtectedRoute>
        }
      />
      
      <Route
        path="/dashboard/users"
        element={
          <ProtectedRoute requiredRoles={[UserRole.TENANT_ADMIN]}>
            <Layout>
              <UsersPage />
            </Layout>
          </ProtectedRoute>
        }
      />
      
      <Route
        path="/dashboard/audit-logs"
        element={
          <ProtectedRoute requiredRoles={[UserRole.TENANT_ADMIN]}>
            <Layout>
              <AuditLogsPage />
            </Layout>
          </ProtectedRoute>
        }
      />

      <Route path="*" element={<Layout><Navigate to="/about" replace /></Layout>} />
    </Routes>
  );
};
