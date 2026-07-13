import { z } from "zod";

export const settingsSchema = z.object({
  displayName: z
    .string()
    .trim()
    .min(2, "Display name must be at least 2 characters")
    .max(50, "Display name must be 50 characters or less"),
  email: z
    .string()
    .trim()
    .min(1, "Email is required")
    .email("Enter a valid email address"),
  bio: z
    .string()
    .max(280, "Bio must be 280 characters or less")
    .optional()
    .or(z.literal("")),
  theme: z.enum(["light", "dark", "system"], {
    required_error: "Select a theme",
  }),
  language: z.enum(["en", "es", "fr", "de"], {
    required_error: "Select a language",
  }),
  emailNotifications: z.boolean(),
  pushNotifications: z.boolean(),
  marketingEmails: z.boolean(),
});

export type SettingsFormValues = z.infer<typeof settingsSchema>;

export const defaultSettingsValues: SettingsFormValues = {
  displayName: "",
  email: "",
  bio: "",
  theme: "system",
  language: "en",
  emailNotifications: true,
  pushNotifications: false,
  marketingEmails: false,
};

export const themeOptions = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
  { value: "system", label: "System" },
] as const;

export const languageOptions = [
  { value: "en", label: "English" },
  { value: "es", label: "Spanish" },
  { value: "fr", label: "French" },
  { value: "de", label: "German" },
] as const;
