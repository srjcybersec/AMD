import { Link } from "react-router-dom";
import { APP_ROUTES } from "../constants/routes.js";

export default function NotFoundPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#0D1F1A] px-4 text-[#F5EDD6]">
      <h1 className="text-3xl font-semibold">Page not found</h1>
      <p className="mt-2 text-sm text-[#F5EDD6]/70">The requested route does not exist.</p>
      <Link
        className="mt-4 rounded-lg bg-[#A8FF3E] px-4 py-2 text-sm font-semibold text-[#0D1F1A]"
        to={APP_ROUTES.dashboard}
      >
        Go to dashboard
      </Link>
    </main>
  );
}
