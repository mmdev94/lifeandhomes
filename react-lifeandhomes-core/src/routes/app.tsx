import { api } from "@/api";
import type { CurrentUserRetrieve200 } from "@/gen";
import { redirect } from "@tanstack/react-router";
import { createFileRoute } from "@tanstack/react-router";
import type { AxiosResponse } from "axios";

import { getNavByRole } from "@/components/blocks/sidebar/sidebar.utils.ts";
import { AppLayout } from "@/components/layouts/app.layout.tsx";

export const Route = createFileRoute("/app")({
  beforeLoad: async () => {
    try {
      const res: AxiosResponse<CurrentUserRetrieve200> =
        await api.get("api/v1/users/me/");
      return {
        user: res.data,
      };
    } catch {
      // If the user is not authenticated, redirect to the login page
      throw redirect({
        to: "/login",
      });
    }
  },
  component: AppRoute,
});

function AppRoute() {
  const context = Route.useRouteContext();
  const sidebarNav = getNavByRole(context?.user?.role || "agent");
  return <AppLayout user={context?.user} sidebarNav={sidebarNav} />;
}
