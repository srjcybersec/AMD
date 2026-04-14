import { useEffect } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { APP_ROUTES } from "../../constants/routes.js";
import { useAuth } from "../../hooks/useAuth.js";
import { LoadingSpinner } from "../common/LoadingSpinner.jsx";

export function ProtectedRoute({ children }) {
  const { user, loading, signInGuest } = useAuth();
  const location = useLocation();

  useEffect(() => {
    if (!loading && !user) {
      signInGuest().catch(() => {
        // Intentionally swallow; route guard will redirect.
      });
    }
  }, [loading, signInGuest, user]);

  if (loading) {
    return <LoadingSpinner />;
  }

  if (!user && location.pathname !== APP_ROUTES.onboarding) {
    return <Navigate to={APP_ROUTES.onboarding} replace />;
  }

  return children;
}
