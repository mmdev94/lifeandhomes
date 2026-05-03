import React from "react";

import { ChevronRightIcon, HomeIcon } from "@heroicons/react/20/solid";

import type { BreadcrumbProps } from "@/components/blocks/breadcrumbs/Breadcrumbs.types.ts";
import {
  linkStyles,
  navStyles,
} from "@/components/blocks/breadcrumbs/breadcrumbs.styles.ts";
import { Link } from "@/components/ui/link.tsx";
import { cx } from "@/components/utils/cx.ts";

const Breadcrumbs: React.FC<BreadcrumbProps> = ({ pages, ...rest }) => {
  const navClasses = cx(navStyles, rest.className);
  const linkHomeClasses = cx(linkStyles());
  const linkPageClasses = cx(linkStyles(), ["ml-3", "font-medium"]);

  return (
    <nav aria-label="Breadcrumb" {...rest} className={navClasses}>
      <ol role="list" className="flex items-center space-x-3">
        <li>
          <div>
            <Link to="/app" className={linkHomeClasses}>
              <HomeIcon aria-hidden="true" className="size-5 shrink-0" />
              <span className="sr-only">Home</span>
            </Link>
          </div>
        </li>
        {pages?.map((page) => (
          <li key={page.name}>
            <div className="flex items-center">
              <ChevronRightIcon
                aria-hidden="true"
                className="size-5 shrink-0 text-gray-400"
              />
              <Link
                to={page.href}
                aria-current={page.current ? "page" : undefined}
                className={linkPageClasses}
              >
                {page.name}
              </Link>
            </div>
          </li>
        ))}
      </ol>
    </nav>
  );
};

export { Breadcrumbs };
