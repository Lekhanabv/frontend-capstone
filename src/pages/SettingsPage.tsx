import { Link } from "react-router-dom";
import { SettingsForm } from "@/components/SettingsForm";
import type { SettingsFormValues } from "@/lib/settingsSchema";

const demoInitialValues: Partial<SettingsFormValues> = {
  displayName: "Jane Doe",
  email: "jane@example.com",
  bio: "Frontend engineer building AI-powered experiences.",
  theme: "system",
  language: "en",
  emailNotifications: true,
  pushNotifications: true,
  marketingEmails: false,
};

export function SettingsPage(): React.ReactElement {
  return (
    <div className="min-h-screen">
      <header className="border-b border-border bg-surface">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-4 sm:px-6">
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-text-muted">
              Account
            </p>
            <h1 className="text-xl font-semibold text-text sm:text-2xl">
              Settings
            </h1>
          </div>
          <Link
            to="/"
            className="text-sm font-medium text-primary hover:text-primary-hover"
          >
            ← Back home
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-10">
        <SettingsForm initialValues={demoInitialValues} />
      </main>
    </div>
  );
}
