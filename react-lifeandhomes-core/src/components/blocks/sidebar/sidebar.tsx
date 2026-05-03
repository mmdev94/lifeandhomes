import type { FC } from "react";

import { Logo } from "@/components/blocks/logo.tsx";
import type { SidebarNav } from "@/components/blocks/sidebar/sidebar.types.ts";
import {
  Sidebar,
  SidebarBody,
  SidebarHeader,
  SidebarItem,
  SidebarLabel,
  SidebarSection,
} from "@/components/ui/sidebar.tsx";

interface AsideProps {
  nav: SidebarNav;
}

const Aside: FC<AsideProps> = ({ nav }) => {
  return (
    <Sidebar>
      <SidebarHeader>
        <SidebarSection>
          <div className="mb-2 flex max-w-3/4 mx-auto">
            <Logo />
          </div>
        </SidebarSection>
      </SidebarHeader>
      <SidebarBody>
        <SidebarSection>
          {nav.map((item) => (
            <SidebarItem key={item.href} href={item.href}>
              {item.icon}
              <SidebarLabel>{item.label}</SidebarLabel>
            </SidebarItem>
          ))}
        </SidebarSection>
      </SidebarBody>
    </Sidebar>
  );
};

export { Aside };
