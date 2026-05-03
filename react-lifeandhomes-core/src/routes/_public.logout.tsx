import { api } from "@/api";
import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/_public/logout")({
  preload: false,
  beforeLoad: async ({ context: { queryClient } }) => {
    try {
      await api.post("/api/v1/auth/logout/");
    } catch (error) {
      // Only log API errors, don't prevent redirect
      console.error("Logout API error:", error);
    } finally {
      queryClient.clear();
    }

    // Always redirect after logout attempt
    throw redirect({ to: "/login" });
  },
  component: () => null,
});
