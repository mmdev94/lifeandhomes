import { createFileRoute } from "@tanstack/react-router";
import { SignupPage } from "@/components/pages/signup.page.tsx";

export const Route = createFileRoute("/_public/signup")({
  component: () => <SignupPage />
});
