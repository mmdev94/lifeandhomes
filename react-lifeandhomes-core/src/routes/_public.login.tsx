import { createFileRoute } from "@tanstack/react-router";

import { LoginPage } from "@/components/pages/login.page.tsx";

export const Route = createFileRoute("/_public/login")({
  // beforeLoad: async ({ location }) => {
  //   try {
  //     await api.get("/api/v1/users/me/");
  //
  //     return redirect({
  //       to: "/app/p",
  //       search: location.href,
  //     });
  //   } catch {
  //     // console.error(e);
  //     // If the user is not authenticated, redirect to the login page
  //     // throw redirect({
  //     //   to: "/login",
  //     //   search: location.href,
  //     // });
  //   }
  // },
  component: LoginPage,
});
