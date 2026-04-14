export const APP_ROUTES = {
  onboarding: "/onboarding",
  dashboard: "/dashboard",
  scan: "/scan",
  insights: "/insights",
  log: "/log",
  profile: "/profile",
  journal: "/journal",
};

export const NAV_ITEMS = [
  { label: "Dashboard", path: APP_ROUTES.dashboard, icon: "⌂" },
  { label: "Scanner", path: APP_ROUTES.scan, icon: "◎" },
  { label: "Insights", path: APP_ROUTES.insights, icon: "◔" },
  { label: "Log", path: APP_ROUTES.log, icon: "☰" },
  { label: "Profile", path: APP_ROUTES.profile, icon: "◉" },
  { label: "Journal", path: APP_ROUTES.journal, icon: "▦" },
];
