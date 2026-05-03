import { createFileRoute } from "@tanstack/react-router";

import { SettingsPage } from "@/components/pages/settings.page.tsx";

export const Route = createFileRoute("/app/settings/")({
  component: SettingsPage,
});