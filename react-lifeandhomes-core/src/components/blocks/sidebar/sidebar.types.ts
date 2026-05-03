import type { ReactNode } from "react";

interface SidebarItem {
  label: string;
  icon?: ReactNode;
  href: string;
  current?: boolean;
}

type SidebarNav = SidebarItem[];

export type { SidebarItem, SidebarNav };
