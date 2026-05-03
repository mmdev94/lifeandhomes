import { StrictMode, useEffect } from "react";
import { Toaster } from "react-hot-toast";

import api from "@/api.ts";
import { ThemeProvider } from "@/contexts/theme-context.tsx";
import { ColorThemeProvider } from "@/components/features/themes/themes.provider.tsx";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { RouterProvider, createRouter } from "@tanstack/react-router";

import { routeTree } from "./routeTree.gen.ts";
import { SearchModalProvider } from "./components/features/search/modal/search.modal-provider.tsx";

const queryClient = new QueryClient();

const router = createRouter({
  routeTree,
  context: {
    queryClient,
    // user will initially be undefined
    // We'll be passing down the user state from within a React component
    // https://tanstack.com/router/latest/docs/framework/react/guide/authenticated-routes#authentication-using-react-contexthooks
    user: undefined!,
  },
  defaultPreload: "intent",
  // Since we're using React Query, we don't want loader calls to ever be stale
  // This will ensure that the loader is always called when the route is preloaded or visited 
  defaultPreloadStaleTime: 0,
});

// Register the router instance for type safety
declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

function InnerApp() {
  // const { data: user } = useSuspenseQuery(currentUserRetrieveQueryOptions());

  return (
    <>
      <RouterProvider router={router} context={{ user: undefined }} />
      <ReactQueryDevtools initialIsOpen={false} />
      <Toaster />
    </>
  );
}

function App() {
  useEffect(() => {
    // Fetch CSRF token when app loads
    (async () => {
      try {
        await api.get("/api/v1/csrf/");
      } catch (error) {
        console.warn("Failed to initialize CSRF token:", error);
      }
    })();
  }, []);

  return (
    <ThemeProvider>
      <ColorThemeProvider>
        <SearchModalProvider>
          <QueryClientProvider client={queryClient}>
            <StrictMode>
              <InnerApp />
            </StrictMode>
            <ReactQueryDevtools initialIsOpen={false} />
          </QueryClientProvider>
        </SearchModalProvider>
      </ColorThemeProvider>
    </ThemeProvider>
  );
}

export default App;
