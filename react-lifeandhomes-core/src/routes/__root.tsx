import type { V1AuthLoginCreateMutationResponse } from "@/gen";
import type { QueryClient } from "@tanstack/react-query";
import { Outlet, createRootRouteWithContext } from "@tanstack/react-router";
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools";
import { SearchModal } from "@/components/features/search/modal/search.modal";

interface CustomRouterContext {
  queryClient: QueryClient;
  // https://tanstack.com/router/latest/docs/framework/react/guide/authenticated-routes#authentication-using-react-contexthooks
  user: V1AuthLoginCreateMutationResponse;
}

export const Route = createRootRouteWithContext<CustomRouterContext>()({
  component: () => (
    <>
      <Outlet />
      <TanStackRouterDevtools position="bottom-left" />
      <SearchModal />
    </>
  ),
});
