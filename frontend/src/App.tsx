import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import PortalShell from './components/PortalShell';
import PublicLayout from './components/PublicLayout';
import { AuthProvider, useAuth } from './context/AuthContext';
import BrowseJobsPage from './pages/BrowseJobsPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import HomePage from './pages/HomePage';
import { AboutPage, ContactPage } from './pages/InfoPages';
import JobDetailPage from './pages/JobDetailPage';
import LoginPage from './pages/LoginPage';
import NotificationsPage from './pages/NotificationsPage';
import RegisterPage from './pages/RegisterPage';
import AdminApplicationsPage from './pages/admin/AdminApplicationsPage';
import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import AdminJobFormPage from './pages/admin/AdminJobFormPage';
import AdminJobSeekersPage from './pages/admin/AdminJobSeekersPage';
import AdminJobsPage from './pages/admin/AdminJobsPage';
import JobSeekerApplicationsPage from './pages/jobseeker/JobSeekerApplicationsPage';
import JobSeekerDashboardPage from './pages/jobseeker/JobSeekerDashboardPage';
import JobSeekerProfilePage from './pages/jobseeker/JobSeekerProfilePage';
import JobSeekerSavedJobsPage from './pages/jobseeker/JobSeekerSavedJobsPage';
import type { RoleName } from './types';

function RoleGuard({ requiredRole }: { requiredRole: RoleName }) {
  const { user, isAuthenticated } = useAuth();
  if (!isAuthenticated || !user) return <Navigate to="/login" replace />;
  if (user.role !== requiredRole) {
    return <Navigate to={user.role === 'ADMIN' ? '/admin' : '/job-seeker'} replace />;
  }
  return <PortalShell />;
}

export function JobBridgeRoutes() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/jobs" element={<BrowseJobsPage />} />
        <Route path="/jobs/:id" element={<JobDetailPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      </Route>

      <Route path="/admin" element={<RoleGuard requiredRole="ADMIN" />}>
        <Route index element={<AdminDashboardPage />} />
        <Route path="jobs" element={<AdminJobsPage />} />
        <Route path="jobs/new" element={<AdminJobFormPage />} />
        <Route path="jobs/:id/edit" element={<AdminJobFormPage />} />
        <Route path="applications" element={<AdminApplicationsPage />} />
        <Route path="job-seekers" element={<AdminJobSeekersPage />} />
        <Route path="notifications" element={<NotificationsPage />} />
      </Route>

      <Route path="/job-seeker" element={<RoleGuard requiredRole="JOB_SEEKER" />}>
        <Route index element={<JobSeekerDashboardPage />} />
        <Route path="jobs" element={<BrowseJobsPage insidePortal />} />
        <Route path="jobs/:id" element={<JobDetailPage insidePortal />} />
        <Route path="applications" element={<JobSeekerApplicationsPage />} />
        <Route path="saved" element={<JobSeekerSavedJobsPage />} />
        <Route path="profile" element={<JobSeekerProfilePage />} />
        <Route path="notifications" element={<NotificationsPage />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <JobBridgeRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}
