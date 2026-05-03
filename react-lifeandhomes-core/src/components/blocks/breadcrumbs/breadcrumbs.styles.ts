import { cva } from "class-variance-authority";

/**
 * Nav styles for breadcrumbs component.
 */

const navBase = ["base"];

const navStyles = cva(navBase, {
  variants: {},
});

/**
 * Link styles for breadcrumbs component.
 */

// - className="ml-4 text-sm font-medium text-gray-500 hover:text-gray-700"
// - <Link href="/" className="text-gray-400 hover:text-gray-500">

const linkBase = ["text-sm/6", "text-zinc-500", "dark:text-zinc-400"];

const linkStyles = cva(linkBase, {
  variants: {},
});

export { navStyles, linkStyles };
