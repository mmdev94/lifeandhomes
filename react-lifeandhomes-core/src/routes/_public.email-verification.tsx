import { createFileRoute } from "@tanstack/react-router";
import { EmailVerificationPage } from "@/components/pages/email-verification.page.tsx";

export const Route = createFileRoute("/_public/email-verification")({
  component: () => <EmailVerificationPage />,
}); 