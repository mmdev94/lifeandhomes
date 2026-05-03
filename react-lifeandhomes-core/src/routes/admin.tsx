import { api } from "@/api";
import { roles } from "@/const.ts";
import type { CurrentUserRetrieve200 } from "@/gen";
import { createFileRoute, redirect } from "@tanstack/react-router";
import type { AxiosResponse } from "axios";

import { getNavByRole } from "@/components/blocks/sidebar/sidebar.utils.ts";
import { AppLayout } from "@/components/layouts/app.layout.tsx";

export const Route = createFileRoute("/admin")({
  beforeLoad: async () => {
    try {
      const res: AxiosResponse<CurrentUserRetrieve200> =
        await api.get("api/v1/users/me/");

      if (!res.data.role || res.data.role !== roles.ADMIN) {
        throw redirect({
          to: "/app",
        });
      }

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
  const sidebarNav = getNavByRole(context?.user?.role || "admin");
  return <AppLayout user={context?.user} sidebarNav={sidebarNav} />;
}
