import type { FC } from "react";

import type { CurrentUserRetrieve200 } from "@/gen";
import { Outlet } from "@tanstack/react-router";

import { Nav } from "@/components/blocks/nav.tsx";
import { Aside } from "@/components/blocks/sidebar/sidebar.tsx";
import type { SidebarNav } from "@/components/blocks/sidebar/sidebar.types.ts";
import { SidebarLayout } from "@/components/ui/sidebar-layout.tsx";

interface AppLayoutProps {
  user: CurrentUserRetrieve200;
  sidebarNav: SidebarNav;
}

const AppLayout: FC<AppLayoutProps> = ({ user, sidebarNav }) => {
  console.info("user", user);
  return (
    <SidebarLayout
      // Note: The `Nav` appears on mobile only.
      navbar={<Nav />}
      sidebar={<Aside nav={sidebarNav} />}
    >
      {/* The `Nav` component is hidden on large screens, so it doesn't interfere with the layout. */}
      <div className="sticky top-0 z-40 -mt-2 hidden lg:block bg-theme-header shadow-sm">
        <Nav className="flex flex-none" />
      </div>
      <div className="grow p-6 lg:rounded-lg lg:bg-white lg:p-10 lg:shadow-xs lg:ring-1 lg:ring-zinc-950/5 dark:lg:bg-zinc-900 dark:lg:ring-white/10">
        <div className="mx-auto max-w-7xl">
          <Outlet />
        </div>
      </div>
    </SidebarLayout>
  );
};

export { AppLayout };
