import React, { forwardRef } from "react";

import * as Headless from "@headlessui/react";
import { type LinkComponent, createLink } from "@tanstack/react-router";

// Base component that wraps anchor elements with Headless UI
const BaseLinkComponent = forwardRef<
  HTMLAnchorElement,
  React.ComponentPropsWithoutRef<"a">
>((props, ref) => {
  return (
    <Headless.DataInteractive>
      <a {...props} ref={ref} />
    </Headless.DataInteractive>
  );
});

// Create the router-aware link using TanStack Router's createLink
const RouterLinkComponent = createLink(BaseLinkComponent);

// Export our Link component that works with TanStack Router
export const Link: LinkComponent<typeof BaseLinkComponent> = (props) => {
  return <RouterLinkComponent {...props} />;
};
