import { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import LoadingScreen from './components/common/LoadingScreen';
import { useAuth } from './contexts/AuthContext';

// Lazy-loaded components
const LandingPage = lazy(() => import('./pages/user/LandingPage'));
const LoginPage = lazy(() => import('./pages/user/LoginPage'));
const RegisterPage = lazy(() => import('./pages/user/RegisterPage'));
const UserDashboard = lazy(() => import('./pages/user/UserDashboard'));
const StartScreening = lazy(() => import('./pages/user/StartScreening'));
const ScreeningInProgress = lazy(() => import('./pages/user/ScreeningInProgress'));
const ScreeningResults = lazy(() => import('./pages/user/ScreeningResults'));
const EnvironmentSetup = lazy(() => import('./pages/user/EnvironmentSetup'));
const AIScreening = lazy(() => import('./pages/user/AIScreening'));
const TherapyPlan = lazy(() => import('./pages/user/TherapyPlan'));
const PastScreenings = lazy(() => import('./pages/user/PastScreenings'));
const ISAAQuestionnaire = lazy(() => import('./pages/user/ISAAQuestionnaire'));

const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'));
const UserManagement = lazy(() => import('./pages/admin/UserManagement'));
const ScreeningsLog = lazy(() => import('./pages/admin/ScreeningsLog'));
const ScreeningDetail = lazy(() => import('./pages/admin/ScreeningDetail'));

// Protected route component
const ProtectedRoute = ({ children, requiredRole }: { children: React.ReactNode; requiredRole?: string }) => {
  const { user, isAuthenticated } = useAuth();
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  if (requiredRole && user?.role !== requiredRole) {
    return <Navigate to="/" replace />;
  }
  
  return <>{children}</>;
};

function App() {
  return (
    <Suspense fallback={<LoadingScreen />}>
      <Routes>
        {/* Public routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        
        {/* Protected User routes */}
        <Route path="/dashboard" element={
          <ProtectedRoute>
            <UserDashboard />
          </ProtectedRoute>
        } />
        <Route path="/start-screening" element={
          <ProtectedRoute>
            <EnvironmentSetup />
          </ProtectedRoute>
        } />
        <Route path="/ai-screening" element={
          <ProtectedRoute>
            <AIScreening />
          </ProtectedRoute>
        } />
        <Route path="/screening-in-progress" element={
          <ProtectedRoute>
            <ScreeningInProgress />
          </ProtectedRoute>
        } />
        <Route path="/results/:id" element={
          <ProtectedRoute>
            <ScreeningResults />
          </ProtectedRoute>
        } />
        <Route path="/past-screenings" element={
          <ProtectedRoute>
            <PastScreenings />
          </ProtectedRoute>
        } />
        <Route path="/isaa-questionnaire" element={
          <ProtectedRoute>
            <ISAAQuestionnaire />
          </ProtectedRoute>
        } />
        <Route path="/therapy-plan" element={
          <ProtectedRoute>
            <TherapyPlan />
          </ProtectedRoute>
        } />
        
        {/* Protected Admin routes */}
        <Route path="/admin" element={
          <ProtectedRoute requiredRole="admin">
            <AdminDashboard />
          </ProtectedRoute>
        } />
        <Route path="/admin/users" element={
          <ProtectedRoute requiredRole="admin">
            <UserManagement />
          </ProtectedRoute>
        } />
        <Route path="/admin/screenings" element={
          <ProtectedRoute requiredRole="admin">
            <ScreeningsLog />
          </ProtectedRoute>
        } />
        <Route path="/admin/screenings/:id" element={
          <ProtectedRoute requiredRole="admin">
            <ScreeningDetail />
          </ProtectedRoute>
        } />
        
        {/* Fallback route */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  );
}

export default App;