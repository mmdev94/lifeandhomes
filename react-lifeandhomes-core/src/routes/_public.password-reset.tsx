import { createFileRoute } from "@tanstack/react-router";
import { PasswordResetPage } from "@/components/pages/password-reset.page.tsx";

export const Route = createFileRoute("/_public/password-reset")({
  component: () => <PasswordResetPage />,
}); 
