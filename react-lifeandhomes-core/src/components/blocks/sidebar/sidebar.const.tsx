import {
  BuildingOfficeIcon,
  CalendarIcon,
  ChartBarIcon,
  ClipboardDocumentListIcon,
  CogIcon,
  DocumentTextIcon,
  HomeIcon,
  MegaphoneIcon,
  PhoneIcon,
  PuzzlePieceIcon,
  UserGroupIcon,
  UsersIcon,
} from "@heroicons/react/20/solid";

import type { SidebarItem } from "@/components/blocks/sidebar/sidebar.types.ts";

const ADMIN_NAV: SidebarItem[] = [
  {
    label: "Dashboard",
    href: "/",
    icon: <HomeIcon />,
  },
  {
    label: "Users & Roles",
    href: "/users",
    icon: <UsersIcon />,
  },
  {
    label: "Properties",
    href: "/properties",
    icon: <BuildingOfficeIcon />,
  },
  {
    label: "System Settings",
    href: "/app/settings/",
    icon: <CogIcon />,
  },
  {
    label: "Integrations",
    href: "/integrations",
    icon: <PuzzlePieceIcon />,
  },
  {
    label: "Analytics",
    href: "/analytics",
    icon: <ChartBarIcon />,
  },
  {
    label: "Content",
    href: "/content",
    icon: <DocumentTextIcon />,
  },
  {
    label: "Logs & Audit",
    href: "/logs",
    icon: <ClipboardDocumentListIcon />,
  },
];

const AGENT_NAV: SidebarItem[] = [
  {
    label: "Dashboard",
    href: "/",
    icon: <HomeIcon />,
  },
  {
    label: "Leads",
    href: "/leads",
    icon: <UserGroupIcon />,
  },
  {
    label: "Properties",
    href: "/app/p",
    icon: <BuildingOfficeIcon />,
  },
  {
    label: "Marketing",
    href: "/marketing",
    icon: <MegaphoneIcon />,
  },
  {
    label: "Calendar",
    href: "/calendar",
    icon: <CalendarIcon />,
  },
  {
    label: "CRM",
    href: "/crm",
    icon: <PhoneIcon />,
  },
  {
    label: "Analytics",
    href: "/analytics",
    icon: <ChartBarIcon />,
  },
  {
    label: "Settings",
    href: "/app/settings/",
    icon: <CogIcon />,
  },
];

export { ADMIN_NAV, AGENT_NAV };
