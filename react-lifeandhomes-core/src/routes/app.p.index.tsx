import { createFileRoute } from "@tanstack/react-router";
import { propertiesListQueryOptions } from "@/gen";

import { PropertiesListPage } from "@/components/pages/properties-list.page.tsx";

export const Route = createFileRoute("/app/p/")({
  loader: async ({ context: { queryClient}}) => {
    // Ensure that the properties list query is fetched
    await queryClient.ensureQueryData(propertiesListQueryOptions())
  },
  component: PropertiesListPage,
});
