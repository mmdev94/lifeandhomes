import { createFileRoute } from "@tanstack/react-router";
import { AppPage } from "@/components/pages/app.page.tsx";
import { postsListQueryOptions } from "@/gen";

export const Route = createFileRoute("/app/")({
  loader: async ({ context: { queryClient } }) => {
    // For slower networks, we can prefetch the posts list query, but don't wait for it to resolve
    // queryClient.prefetchQuery(postsListQueryOptions())

    // Ensure that the posts list query is fetched
    await queryClient.ensureQueryData(postsListQueryOptions());
  },
  component: AppPage,
});
