import { Navigate } from 'react-router';
import { useAuth } from '../context/AuthContext';
import Navbar from './Navbar';

// ProtectedRoute: renders children only when authenticated.
export function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return null;
  if (!user) return <Navigate to="/login" replace />;
  return <>{children}</>;
}

// RoleRoute: renders children only when authenticated AND user.role is one of allowed roles.
export function RoleRoute({ roles, children }) {
  const { user, loading } = useAuth();
  if (loading) return null;
  if (!user) return <Navigate to="/login" replace />;
  if (!roles.includes(user.role)) return <Navigate to="/403" replace />;
  return <>{children}</>;
}

// AppShell: navbar wrapper used by every routed page. `fluid` lets the
// landing page render full-bleed sections under the overlay navbar.
export function AppShell({ children, fluid = false }) {
  return (
    <div className="flex flex-col min-h-screen bg-background text-text">
      <Navbar />
      <main className={fluid ? 'flex-1' : 'flex-1 container mx-auto px-4 sm:px-6 lg:px-8 py-6'}>
        {children}
      </main>
    </div>
  );
}
