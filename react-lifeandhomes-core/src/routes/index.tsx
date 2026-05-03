import { Outlet, createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  beforeLoad: async ({ location }) => {
    // If the user is not authenticated, redirect to the login page
    throw redirect({
      to: "/login",
      search: location.href,
    });
  },
  component: () => <Outlet />,
});
