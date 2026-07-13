import { Link, Route, Routes } from "react-router-dom";
import { SettingsPage } from "@/pages/SettingsPage";

function HomePage(): React.ReactElement {
  const appName = import.meta.env.VITE_APP_NAME ?? "Frontend AI Capstone";

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4">
      <div className="max-w-md text-center">
        <h1 className="text-3xl font-bold tracking-tight text-text sm:text-4xl">
          {appName}
        </h1>
        <p className="mt-3 text-text-muted">
          A modern web application with AI-powered features.
        </p>
        <Link
          to="/settings"
          className="mt-6 inline-flex items-center rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-primary-hover"
        >
          Open settings
        </Link>
      </div>
    </div>
  );
}

export default function App(): React.ReactElement {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/settings" element={<SettingsPage />} />
    </Routes>
  );
}
