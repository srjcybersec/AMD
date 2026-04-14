import { Suspense, lazy } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { AppLayout } from "../components/layout/AppLayout.jsx";
import { ProtectedRoute } from "../components/auth/ProtectedRoute.jsx";
import { APP_ROUTES } from "../constants/routes.js";
import { LoadingSpinner } from "../components/common/LoadingSpinner.jsx";

const OnboardingPage = lazy(() => import("../pages/OnboardingPage.jsx"));
const DashboardPage = lazy(() => import("../pages/DashboardPage.jsx"));
const ScanPage = lazy(() => import("../pages/ScanPage.jsx"));
const InsightsPage = lazy(() => import("../pages/InsightsPage.jsx"));
const LogPage = lazy(() => import("../pages/LogPage.jsx"));
const ProfilePage = lazy(() => import("../pages/ProfilePage.jsx"));
const JournalPage = lazy(() => import("../pages/JournalPage.jsx"));
const NotFoundPage = lazy(() => import("../pages/NotFoundPage.jsx"));

export function AppRouter() {
  return (
    <BrowserRouter>
      <Suspense fallback={<LoadingSpinner />}>
        <Routes>
          <Route path="/" element={<Navigate to={APP_ROUTES.dashboard} replace />} />
          <Route path={APP_ROUTES.onboarding} element={<OnboardingPage />} />
          <Route
            element={
              <ProtectedRoute>
                <AppLayout />
              </ProtectedRoute>
            }
          >
            <Route path={APP_ROUTES.dashboard} element={<DashboardPage />} />
            <Route path={APP_ROUTES.scan} element={<ScanPage />} />
            <Route path={APP_ROUTES.insights} element={<InsightsPage />} />
            <Route path={APP_ROUTES.log} element={<LogPage />} />
            <Route path={APP_ROUTES.profile} element={<ProfilePage />} />
            <Route path={APP_ROUTES.journal} element={<JournalPage />} />
          </Route>
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
