import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import { Select } from "@/components/ui/Select";
import { Switch } from "@/components/ui/Switch";
import { Textarea } from "@/components/ui/Textarea";
import {
  defaultSettingsValues,
  languageOptions,
  settingsSchema,
  themeOptions,
  type SettingsFormValues,
} from "@/lib/settingsSchema";
import { useState } from "react";

interface SettingsFormProps {
  initialValues?: Partial<SettingsFormValues>;
  onSubmit?: (values: SettingsFormValues) => Promise<void> | void;
}

export function SettingsForm({
  initialValues,
  onSubmit,
}: SettingsFormProps): React.ReactElement {
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "success" | "error"
  >("idle");

  const {
    register,
    control,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<SettingsFormValues>({
    resolver: zodResolver(settingsSchema),
    defaultValues: { ...defaultSettingsValues, ...initialValues },
    mode: "onBlur",
  });

  const bioValue = watch("bio") ?? "";

  const handleFormSubmit = handleSubmit(async (values) => {
    setSubmitStatus("idle");

    try {
      if (onSubmit) {
        await onSubmit(values);
      } else {
        await new Promise((resolve) => setTimeout(resolve, 800));
      }
      setSubmitStatus("success");
      reset(values);
    } catch {
      setSubmitStatus("error");
    }
  });

  const handleReset = (): void => {
    reset({ ...defaultSettingsValues, ...initialValues });
    setSubmitStatus("idle");
  };

  return (
    <form
      onSubmit={handleFormSubmit}
      noValidate
      className="space-y-8"
      aria-label="Settings form"
    >
      {/* Profile section */}
      <section
        aria-labelledby="profile-heading"
        className="rounded-xl border border-border bg-surface p-5 shadow-sm sm:p-6"
      >
        <div className="mb-6 border-b border-border pb-4">
          <h2
            id="profile-heading"
            className="text-lg font-semibold text-text"
          >
            Profile
          </h2>
          <p className="mt-1 text-sm text-text-muted">
            Update your public profile information.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="space-y-1.5">
              <Label htmlFor="displayName" required>
                Display name
              </Label>
              <Input
                id="displayName"
                autoComplete="name"
                placeholder="Jane Doe"
                error={errors.displayName?.message}
                {...register("displayName")}
              />
            </div>
          </div>

          <div className="sm:col-span-2 lg:col-span-1">
            <div className="space-y-1.5">
              <Label htmlFor="email" required>
                Email address
              </Label>
              <Input
                id="email"
                type="email"
                autoComplete="email"
                placeholder="jane@example.com"
                error={errors.email?.message}
                {...register("email")}
              />
            </div>
          </div>

          <div className="sm:col-span-2">
            <div className="space-y-1.5">
              <Label htmlFor="bio">Bio</Label>
              <Textarea
                id="bio"
                placeholder="Tell us a little about yourself..."
                rows={4}
                maxLength={280}
                error={errors.bio?.message}
                {...register("bio")}
              />
              <p className="text-right text-xs text-text-muted">
                {bioValue.length}/280
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Preferences section */}
      <section
        aria-labelledby="preferences-heading"
        className="rounded-xl border border-border bg-surface p-5 shadow-sm sm:p-6"
      >
        <div className="mb-6 border-b border-border pb-4">
          <h2
            id="preferences-heading"
            className="text-lg font-semibold text-text"
          >
            Preferences
          </h2>
          <p className="mt-1 text-sm text-text-muted">
            Customize your app experience.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label htmlFor="theme" required>
              Theme
            </Label>
            <Select
              id="theme"
              options={[...themeOptions]}
              error={errors.theme?.message}
              {...register("theme")}
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="language" required>
              Language
            </Label>
            <Select
              id="language"
              options={[...languageOptions]}
              error={errors.language?.message}
              {...register("language")}
            />
          </div>
        </div>
      </section>

      {/* Notifications section */}
      <section
        aria-labelledby="notifications-heading"
        className="rounded-xl border border-border bg-surface p-5 shadow-sm sm:p-6"
      >
        <div className="mb-6 border-b border-border pb-4">
          <h2
            id="notifications-heading"
            className="text-lg font-semibold text-text"
          >
            Notifications
          </h2>
          <p className="mt-1 text-sm text-text-muted">
            Choose how you want to be notified.
          </p>
        </div>

        <div className="space-y-5">
          <Controller
            name="emailNotifications"
            control={control}
            render={({ field }) => (
              <Switch
                id="emailNotifications"
                label="Email notifications"
                description="Receive updates about your account activity."
                checked={field.value}
                onChange={field.onChange}
              />
            )}
          />

          <Controller
            name="pushNotifications"
            control={control}
            render={({ field }) => (
              <Switch
                id="pushNotifications"
                label="Push notifications"
                description="Get real-time alerts on your device."
                checked={field.value}
                onChange={field.onChange}
              />
            )}
          />

          <Controller
            name="marketingEmails"
            control={control}
            render={({ field }) => (
              <Switch
                id="marketingEmails"
                label="Marketing emails"
                description="Product news, tips, and promotional offers."
                checked={field.value}
                onChange={field.onChange}
              />
            )}
          />
        </div>
      </section>

      {/* Status messages */}
      {submitStatus === "success" && (
        <div
          role="status"
          className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800"
        >
          Settings saved successfully.
        </div>
      )}

      {submitStatus === "error" && (
        <div
          role="alert"
          className="rounded-lg border border-danger/30 bg-danger-muted px-4 py-3 text-sm text-danger"
        >
          Something went wrong. Please try again.
        </div>
      )}

      {/* Actions */}
      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <Button
          type="button"
          variant="secondary"
          onClick={handleReset}
          disabled={!isDirty || isSubmitting}
        >
          Reset changes
        </Button>
        <Button type="submit" disabled={isSubmitting || !isDirty}>
          {isSubmitting ? "Saving…" : "Save settings"}
        </Button>
      </div>
    </form>
  );
}
