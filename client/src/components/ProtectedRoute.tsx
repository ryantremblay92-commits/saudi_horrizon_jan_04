import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";

export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  console.log('🔐 [DEBUG] ProtectedRoute Check:', {
    path: location.pathname,
    isAuthenticated,
    willRedirect: !isAuthenticated
  });

  if (!isAuthenticated) {
    console.log('🚫 [DEBUG] ProtectedRoute: Authentication failed, redirecting to login');
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  console.log('✅ [DEBUG] ProtectedRoute: Access granted, rendering children');
  return <>{children}</>;
}

