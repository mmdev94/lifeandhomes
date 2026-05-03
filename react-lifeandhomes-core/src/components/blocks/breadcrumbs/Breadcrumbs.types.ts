import type { HTMLAttributes } from "react";

import type { LinkOptions } from "@tanstack/react-router";

interface BreadcrumbItem {
  name: string;
  href: LinkOptions["to"];
  current?: boolean;
}

interface BreadcrumbProps extends HTMLAttributes<HTMLDivElement> {
  pages: BreadcrumbItem[];
}

export type { BreadcrumbItem, BreadcrumbProps };
